import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Snack } from '../../entity/snack.entity';
import { SnackRepository } from '../interface/snack.repository.interface';

@Injectable()
export class TypeOrmSnackRepository implements SnackRepository {
  constructor(
    @InjectRepository(Snack)
    private readonly repository: Repository<Snack>,
  ) {}

  async save(snack: Snack): Promise<Snack> {
    return this.repository.save(snack);
  }

  async findById(id: string): Promise<Snack | null> {
    return this.repository.findOne({ where: { id }, relations: { category: true } });
  }

  async findByName(name: string): Promise<Snack | null> {
    return this.repository.findOne({ where: { name }, relations: { category: true } });
  }

  async findAll(): Promise<Snack[]> {
    return this.repository.find({ relations: { category: true }, order: { name: 'ASC' } });
  }

  async findByCategoryId(categoryId: string): Promise<Snack[]> {
    return this.repository.find({ where: { categoryId }, relations: { category: true }, order: { name: 'ASC' } });
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
