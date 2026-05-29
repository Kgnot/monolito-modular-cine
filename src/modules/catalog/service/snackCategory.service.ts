import { Injectable, Inject, BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { SNACK_CATEGORY_REPOSITORY, type SnackCategoryRepository } from '../persistence/repository/interface';
import { CreateSnackCategoryDto } from '../api';
import { SnackCategoryResponseDto } from '../api/dto/responses/snackCategory.response';
import { SnackCategory } from '../persistence/entity';

@Injectable()
export class SnackCategoryService {
  constructor(@Inject(SNACK_CATEGORY_REPOSITORY) private readonly repo: SnackCategoryRepository) {}

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').trim();
    if (!normalized) throw new BadRequestException(`${field} is required`);
    return normalized;
  }

  async createCategory(dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto> {
    const name = this.requireText(dto.name, 'name');
    const existing = await this.repo.findByName(name);
    if (existing) throw new ConflictException(`Category '${name}' already exists`);
    const entity = new SnackCategory();
    entity.name = name;
    const saved = await this.repo.save(entity);
    return { id: String(saved.id), name: saved.name, createdAt: saved.createdAt ?? new Date(0), updatedAt: saved.updatedAt ?? new Date(0) };
  }

  async listCategories(): Promise<SnackCategoryResponseDto[]> {
    const list = await this.repo.findAll();
    return list.map(c => ({ id: String(c.id), name: c.name, createdAt: c.createdAt ?? new Date(0), updatedAt: c.updatedAt ?? new Date(0) }));
  }

  async getCategory(id: string): Promise<SnackCategoryResponseDto> {
    const c = await this.repo.findById(id as any);
    if (!c) throw new NotFoundException(`Category ${id} not found`);
    return { id: String(c.id), name: c.name, createdAt: c.createdAt ?? new Date(0), updatedAt: c.updatedAt ?? new Date(0) };
  }

  async updateCategory(id: string, dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto> {
    const existing = await this.repo.findById(id as any);
    if (!existing) throw new NotFoundException(`Category ${id} not found`);
    const name = this.requireText(dto.name, 'name');
    const byName = await this.repo.findByName(name);
    if (byName && String(byName.id) !== id) throw new ConflictException(`Category '${name}' already exists`);
    existing.name = name;
    const saved = await this.repo.save(existing);
    return { id: String(saved.id), name: saved.name, createdAt: saved.createdAt ?? new Date(0), updatedAt: saved.updatedAt ?? new Date(0) };
  }

  async deleteCategory(id: string): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundException(`Category ${id} not found`);
    await this.repo.delete(id);
  }
}
