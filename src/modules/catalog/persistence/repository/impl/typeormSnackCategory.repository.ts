import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SnackCategory } from '../../entity/snackCategory.entity';
import { SnackCategoryRepository } from '../interface/snackCategory.repository.interface';

@Injectable()
export class TypeOrmSnackCategoryRepository implements SnackCategoryRepository {
  constructor(
    @InjectRepository(SnackCategory)
    private readonly repository: Repository<SnackCategory>,
  ) {}

  async save(snackCategory: SnackCategory): Promise<SnackCategory> {
    return this.repository.save(snackCategory);
  }

  async findById(id: string): Promise<SnackCategory | null> {
    return this.repository.findOne({ where: { id } });
  }

  async findByName(name: string): Promise<SnackCategory | null> {
    return this.repository.findOne({ where: { name } });
  }

  async findAll(): Promise<SnackCategory[]> {
    return this.repository.find({ order: { name: 'ASC' } });
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
