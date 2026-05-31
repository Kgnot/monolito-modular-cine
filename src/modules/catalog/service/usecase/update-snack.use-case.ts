import { Injectable, Inject, NotFoundException, BadRequestException } from '@nestjs/common';
import { City } from '@database/region';
import { CATALOG_UNIT_OF_WORK, type ICatalogUnitOfWork } from '@modules/catalog/persistence/unit-of-work.interface';
import { SnackServiceDto } from '@modules/catalog/service/dto/snack-service.dto';
import { UpdateSnackCommand } from './command/update-snack.command';
import type { ConcessionsPort } from '@modules/consessions/api/consessions.api';
import { CONSESSIONS_PORT } from '@modules/consessions/api/consessions.token';
import { UpdateSnackMapper } from '@modules/catalog/service/mapper/update-snack.mapper';

@Injectable()
export class UpdateSnackUseCase {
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

  async execute(id: string, command: UpdateSnackCommand): Promise<SnackServiceDto> {
    const savedSnack = await this.unitOfWork.execute(City.CENTRAL, async (factory) => {
      const snackRepo = factory.snack();
      const categoryRepo = factory.snackCategory();

      const existing = await snackRepo.findById(id);
      if (!existing) throw new NotFoundException(`Snack ${id} not found`);

      if (command.name !== undefined) existing.name = this.requireText(command.name, 'name');
      if (command.description !== undefined) existing.description = command.description;
      if (command.basePrice !== undefined) {
        this.requirePositiveDecimal(command.basePrice, 'basePrice');
        existing.basePrice = command.basePrice;
      }
      if (command.isActive !== undefined) existing.isActive = command.isActive;

      if (command.categoryId !== undefined) {
        const category = await categoryRepo.findById(command.categoryId);
        if (!category) throw new NotFoundException(`Category ${command.categoryId} not found`);
        existing.category = category;
        existing.categoryId = category.id;
      }

      const saved = await snackRepo.save(existing);
      const full = (await snackRepo.findById(saved.id)) ?? saved;
      return UpdateSnackMapper.toDto(full);
    });

    await Promise.all(
      this.getSyncCities().map((city) =>
        this.concessionsPort.updateSnack(city, UpdateSnackMapper.toConcessionsSnack(savedSnack)),
      ),
    );

    return savedSnack;
  }
}