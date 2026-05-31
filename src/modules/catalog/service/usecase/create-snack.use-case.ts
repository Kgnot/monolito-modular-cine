import { Injectable, Inject, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { City } from '@database/region';
import type { ConcessionsPort } from '@modules/consessions/api/consessions.api';
import { CONSESSIONS_PORT } from '@modules/consessions/api/consessions.token';
import { CreateSnackCommand } from './command/create-snack.command';
import {
  CATALOG_UNIT_OF_WORK,
  type ICatalogUnitOfWork,
} from '@modules/catalog/persistence/unit-of-work.interface';
import { SnackServiceDto } from '@modules/catalog/service/dto/snack-service.dto';
import { Snack } from '@modules/catalog/persistence/entity';
import { CreateSnackMapper } from '@modules/catalog/service/mapper/create-snack.mapper';

@Injectable()
export class CreateSnackUseCase {
  constructor(
    @Inject(CATALOG_UNIT_OF_WORK) private readonly unitOfWork: ICatalogUnitOfWork,
    @Inject(CONSESSIONS_PORT) private readonly concessionsPort: ConcessionsPort,
  ) {}

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').toString().trim();
    if (!normalized) throw new BadRequestException(`${field} is required`);
    return normalized;
  }

  private requirePositiveDecimal(value: string, field: string): string {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed <= 0)
      throw new BadRequestException(`${field} must be a valid number greater than 0`);
    return value;
  }

  private getSyncCities(): City[] {
    return Object.values(City).filter((city) => city !== City.CENTRAL);
  }

  async execute(command: CreateSnackCommand): Promise<SnackServiceDto> {
    const name = this.requireText(command.name, 'name');
    this.requirePositiveDecimal(command.basePrice, 'basePrice');

    const savedSnack = await this.unitOfWork.execute(City.CENTRAL, async (factory) => {
      const snackRepo = factory.snack();
      const categoryRepo = factory.snackCategory();

      const existingByName = await snackRepo.findByName(name);
      if (existingByName) throw new ConflictException(`Snack '${name}' already exists`);

      const category = await categoryRepo.findById(command.categoryId);
      if (!category) throw new NotFoundException(`Category ${command.categoryId} not found`);

      const entity = new Snack();
      entity.name = name;
      entity.description = command.description ?? null;
      entity.basePrice = command.basePrice;
      entity.categoryId = category.id;
      entity.isActive = command.isActive ?? true;

      const saved = await snackRepo.save(entity);
      const full = (await snackRepo.findById(saved.id)) ?? saved;
      return CreateSnackMapper.toDto(full);
    });

    await Promise.all(
      this.getSyncCities().map((city) =>
        this.concessionsPort.createSnack(city, CreateSnackMapper.toConcessionsSnack(savedSnack)),
      ),
    );

    return savedSnack;
  }
}