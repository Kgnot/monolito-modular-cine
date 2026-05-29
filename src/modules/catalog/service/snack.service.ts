import { Injectable, Inject, BadRequestException, NotFoundException, ConflictException } from '@nestjs/common';
import { SNACK_REPOSITORY, SNACK_CATEGORY_REPOSITORY, type SnackRepository, type SnackCategoryRepository } from '../persistence/repository/interface';
import { CreateSnackDto, UpdateSnackDto } from '../api';
import { SnackResponseDto } from '../api/dto/responses/snack.response';
import { Snack } from '../persistence/entity';

@Injectable()
export class SnackService {
  constructor(
    @Inject(SNACK_REPOSITORY) private readonly repo: SnackRepository,
    @Inject(SNACK_CATEGORY_REPOSITORY) private readonly categoryRepo: SnackCategoryRepository,
  ) {}

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').toString().trim();
    if (!normalized) throw new BadRequestException(`${field} is required`);
    return normalized;
  }

  private map(sn: any): SnackResponseDto {
    return {
      id: sn.id,
      name: sn.name,
      description: sn.description ?? null,
      basePrice: sn.basePrice,
      isActive: !!sn.isActive,
      category: { id: String(sn.category?.id), name: sn.category?.name, createdAt: sn.category?.createdAt ?? new Date(0), updatedAt: sn.category?.updatedAt ?? new Date(0) },
      createdAt: sn.createdAt ?? new Date(0),
      updatedAt: sn.updatedAt ?? new Date(0),
    };
  }

  async createSnack(dto: CreateSnackDto): Promise<SnackResponseDto> {
    const name = this.requireText(dto.name, 'name');
    const existing = await this.repo.findByName(name);
    if (existing) throw new ConflictException(`Snack '${name}' already exists`);
    const category = await this.categoryRepo.findById(dto.categoryId);
    if (!category) throw new NotFoundException(`Category ${dto.categoryId} not found`);
    const entity = new Snack();
    entity.name = name;
    entity.description = dto.description ?? null;
    entity.basePrice = dto.basePrice;
    entity.category = category;
    entity.categoryId = category.id;
    const saved = await this.repo.save(entity);
    return this.map(saved);
  }

  async listSnacks(): Promise<SnackResponseDto[]> {
    const list = await this.repo.findAll();
    return list.map(s => this.map(s));
  }

  async getSnack(id: string): Promise<SnackResponseDto> {
    const s = await this.repo.findById(id);
    if (!s) throw new NotFoundException(`Snack ${id} not found`);
    return this.map(s);
  }

  async updateSnack(id: string, dto: UpdateSnackDto): Promise<SnackResponseDto> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundException(`Snack ${id} not found`);
    if (dto.name !== undefined) existing.name = this.requireText(dto.name, 'name');
    if (dto.description !== undefined) existing.description = dto.description;
    if (dto.basePrice !== undefined) existing.basePrice = dto.basePrice;
    if (dto.isActive !== undefined) existing.isActive = dto.isActive;
    if (dto.categoryId !== undefined) {
      const cat = await this.categoryRepo.findById(dto.categoryId);
      if (!cat) throw new NotFoundException(`Category ${dto.categoryId} not found`);
      existing.category = cat;
      existing.categoryId = cat.id;
    }
    const saved = await this.repo.save(existing);
    return this.map(saved);
  }

  async deleteSnack(id: string): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundException(`Snack ${id} not found`);
    await this.repo.delete(id);
  }

  async getSnacksByCategory(categoryId: string): Promise<SnackResponseDto[]> {
    const list = await this.repo.findByCategoryId(categoryId);
    return list.map(s => this.map(s));
  }
}
