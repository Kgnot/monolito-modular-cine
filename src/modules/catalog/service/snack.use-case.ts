import { Injectable, Inject, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { CreateSnackDto, UpdateSnackDto } from '../api';
import { Snack } from '../persistence/entity';
import type { ICatalogUnitOfWork } from '../persistence/unit-of-work.interface';
import { CATALOG_UNIT_OF_WORK } from '../persistence/unit-of-work.interface';
import { City } from '../../../database/region';

@Injectable()
export class SnackUseCase {
  constructor(@Inject(CATALOG_UNIT_OF_WORK) private readonly unitOfWork: ICatalogUnitOfWork) {}

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').toString().trim();
    if (!normalized) throw new BadRequestException(`${field} is required`);
    return normalized;
  }

  private requirePositiveDecimal(value: string, field: string): string {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed <= 0) throw new BadRequestException(`${field} must be a valid number greater than 0`);
    return value;
  }

  async createSnack(dto: CreateSnackDto) {
    const name = this.requireText(dto.name, 'name');
    this.requirePositiveDecimal(dto.basePrice, 'basePrice');

    return this.unitOfWork.execute(City.CENTRAL, async factory => {
      const snackRepo = factory.snack();
      const categoryRepo = factory.snackCategory();

      const existingByName = await snackRepo.findByName(name);
      if (existingByName) throw new ConflictException(`Snack '${name}' already exists`);

      const category = await categoryRepo.findById(dto.categoryId);
      if (!category) throw new NotFoundException(`Category ${dto.categoryId} not found`);

      const entity = new Snack();
      entity.name = name;
      entity.description = dto.description ?? null;
      entity.basePrice = dto.basePrice;
      entity.categoryId = category.id as any;
      entity.isActive = dto.isActive ?? true;

      const saved = await snackRepo.save(entity);
      const full = (await snackRepo.findById(saved.id)) ?? saved;
      return {
        id: full.id,
        name: full.name,
        description: full.description ?? null,
        basePrice: full.basePrice,
        isActive: !!full.isActive,
        category: { id: String(full.category?.id), name: full.category?.name, createdAt: full.category?.createdAt ?? new Date(0), updatedAt: full.category?.updatedAt ?? new Date(0) },
        createdAt: full.createdAt ?? new Date(0),
        updatedAt: full.updatedAt ?? new Date(0),
      };
    });
  }

  async updateSnack(id: string, dto: UpdateSnackDto) {
    return this.unitOfWork.execute(City.CENTRAL, async factory => {
      const snackRepo = factory.snack();
      const categoryRepo = factory.snackCategory();

      const existing = await snackRepo.findById(id);
      if (!existing) throw new NotFoundException(`Snack ${id} not found`);

      if (dto.name !== undefined) existing.name = this.requireText(dto.name, 'name');
      if (dto.description !== undefined) existing.description = dto.description;
      if (dto.basePrice !== undefined) {
        this.requirePositiveDecimal(dto.basePrice, 'basePrice');
        existing.basePrice = dto.basePrice;
      }
      if (dto.isActive !== undefined) existing.isActive = dto.isActive;

      if (dto.categoryId !== undefined) {
        const cat = await categoryRepo.findById(dto.categoryId);
        if (!cat) throw new NotFoundException(`Category ${dto.categoryId} not found`);
        existing.category = cat as any;
        existing.categoryId = cat.id as any;
      }

      const saved = await snackRepo.save(existing);
      const full = (await snackRepo.findById(saved.id)) ?? saved;
      return {
        id: full.id,
        name: full.name,
        description: full.description ?? null,
        basePrice: full.basePrice,
        isActive: !!full.isActive,
        category: { id: String(full.category?.id), name: full.category?.name, createdAt: full.category?.createdAt ?? new Date(0), updatedAt: full.category?.updatedAt ?? new Date(0) },
        createdAt: full.createdAt ?? new Date(0),
        updatedAt: full.updatedAt ?? new Date(0),
      };
    });
  }
}
