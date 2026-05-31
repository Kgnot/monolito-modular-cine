import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import {
  SNACK_REPOSITORY,
  type SnackRepository,
} from '../persistence/repository/interface';
import { SnackServiceDto } from '@modules/catalog/service/dto/snack-service.dto';
import { SnackServiceMapper } from '@modules/catalog/service/mapper/snack-service.mapper';

@Injectable()
export class SnackService {
  constructor(
    @Inject(SNACK_REPOSITORY) private readonly repo: SnackRepository,
  ) {}

  async listSnacks(): Promise<SnackServiceDto[]> {
    const list = await this.repo.findAll();
    return list.map(SnackServiceMapper.toDto);
  }

  async getSnack(id: string): Promise<SnackServiceDto> {
    const snack = await this.repo.findById(id);
    if (!snack) throw new NotFoundException(`Snack ${id} not found`);
    return SnackServiceMapper.toDto(snack);
  }

  async deleteSnack(id: string): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundException(`Snack ${id} not found`);
    await this.repo.delete(id);
  }

  async getSnacksByCategory(categoryId: number): Promise<SnackServiceDto[]> {
    const list = await this.repo.findByCategoryId(categoryId);
    return list.map(SnackServiceMapper.toDto);
  }
}
