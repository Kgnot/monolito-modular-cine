import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { SnackPriceHistory } from '../../entity/snackPriceHistory.entity';
import { SnackPriceHistoryRepository } from '../interface/snackPriceHistory.repository.interface';

@Injectable()
export class TypeOrmSnackPriceHistoryRepository implements SnackPriceHistoryRepository {
  constructor(
    @InjectRepository(SnackPriceHistory)
    private readonly repository: Repository<SnackPriceHistory>,
  ) {}

  async save(snackPriceHistory: SnackPriceHistory): Promise<SnackPriceHistory> {
    return this.repository.save(snackPriceHistory);
  }

  async findById(id: string): Promise<SnackPriceHistory | null> {
    return this.repository.findOne({ where: { id }, relations: { snack: true } });
  }

  async findAll(): Promise<SnackPriceHistory[]> {
    return this.repository.find({ relations: { snack: true }, order: { startDate: 'DESC' } });
  }

  async findBySnackId(snackId: string): Promise<SnackPriceHistory[]> {
    return this.repository.find({ where: { snackId }, relations: { snack: true }, order: { startDate: 'DESC' } });
  }

  async findCurrentBySnackId(snackId: string): Promise<SnackPriceHistory | null> {
    return this.repository.findOne({ where: { snackId, endDate: IsNull() }, relations: { snack: true } });
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
