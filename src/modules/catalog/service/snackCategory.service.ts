import { Injectable, Inject, BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { SNACK_CATEGORY_REPOSITORY, type SnackCategoryRepository } from '../persistence/repository/interface';
import { SnackCategory } from '@modules/catalog/persistence/entity';
import { SnackCategoryServiceDto } from '@modules/catalog/service/dto/snack-category-service.dto';
import { SnackCategoryServiceMapper } from '@modules/catalog/service/mapper/snack-category-service.mapper';


export interface CreateSnackCategoryServiceDto {
  name: string;
}

@Injectable()
export class SnackCategoryService {
  constructor(@Inject(SNACK_CATEGORY_REPOSITORY) private readonly repo: SnackCategoryRepository) {}

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').trim();
    if (!normalized) throw new BadRequestException(`${field} is required`);
    return normalized;
  }

  async createCategory(dto: CreateSnackCategoryServiceDto): Promise<SnackCategoryServiceDto> {
    const name = this.requireText(dto.name, 'name');
    const existing = await this.repo.findByName(name);
    if (existing) throw new ConflictException(`Category '${name}' already exists`);
    const entity = new SnackCategory();
    entity.name = name;
    const saved = await this.repo.save(entity);
    return SnackCategoryServiceMapper.toDto(saved);
  }

  async listCategories(): Promise<SnackCategoryServiceDto[]> {
    const list = await this.repo.findAll();
    return list.map(SnackCategoryServiceMapper.toDto);
  }

  async getCategory(id: number): Promise<SnackCategoryServiceDto> {
    const category = await this.repo.findById(id);
    if (!category) throw new NotFoundException(`Category ${id} not found`);
    return SnackCategoryServiceMapper.toDto(category);
  }

  async updateCategory(id: number, dto: CreateSnackCategoryServiceDto): Promise<SnackCategoryServiceDto> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundException(`Category ${id} not found`);
    const name = this.requireText(dto.name, 'name');
    const byName = await this.repo.findByName(name);
    if (byName && byName.id !== id) throw new ConflictException(`Category '${name}' already exists`);
    existing.name = name;
    const saved = await this.repo.save(existing);
    return SnackCategoryServiceMapper.toDto(saved);
  }

  async deleteCategory(id: number): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundException(`Category ${id} not found`);
    await this.repo.delete(id);
  }
}