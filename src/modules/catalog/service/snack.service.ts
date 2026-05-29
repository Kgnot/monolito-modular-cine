import { Injectable, Inject, BadRequestException, NotFoundException, ConflictException } from '@nestjs/common';
import { SNACK_REPOSITORY, type SnackRepository } from '../persistence/repository/interface';
import { CreateSnackDto, UpdateSnackDto } from '../api';
import { SnackResponseDto } from '../api/dto/responses/snack.response';
import { Snack } from '../persistence/entity';

@Injectable()
export class SnackService {
  constructor(@Inject(SNACK_REPOSITORY) private readonly repo: SnackRepository) {}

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

  // Creation and update that require cross-repository validation now live in SnackUseCase

  async listSnacks(): Promise<SnackResponseDto[]> {
    const list = await this.repo.findAll();
    return list.map(s => this.map(s));
  }

  async getSnack(id: string): Promise<SnackResponseDto> {
    const s = await this.repo.findById(id);
    if (!s) throw new NotFoundException(`Snack ${id} not found`);
    return this.map(s);
  }

  // Creation and update that require cross-repository validation now live in SnackUseCase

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
