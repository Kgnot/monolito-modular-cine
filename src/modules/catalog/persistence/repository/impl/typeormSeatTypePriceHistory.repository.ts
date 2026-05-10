import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { SeatTypePriceHistory } from '../../entity/seatTypePriceHistory.entity';
import { SeatTypePriceHistoryRepository } from '../interface/seatTypePriceHistory.repository.interface';

@Injectable()
export class TypeOrmSeatTypePriceHistoryRepository implements SeatTypePriceHistoryRepository {
  constructor(
    @InjectRepository(SeatTypePriceHistory)
    private readonly repository: Repository<SeatTypePriceHistory>,
  ) {}

  async save(seatTypePriceHistory: SeatTypePriceHistory): Promise<SeatTypePriceHistory> {
    return this.repository.save(seatTypePriceHistory);
  }

  async findById(id: string): Promise<SeatTypePriceHistory | null> {
    return this.repository.findOne({ where: { id }, relations: { seatType: true } });
  }

  async findAll(): Promise<SeatTypePriceHistory[]> {
    return this.repository.find({ relations: { seatType: true }, order: { startDate: 'DESC' } });
  }

  async findBySeatTypeId(seatTypeId: string): Promise<SeatTypePriceHistory[]> {
    return this.repository.find({ where: { seatTypeId }, relations: { seatType: true }, order: { startDate: 'DESC' } });
  }

  async findCurrentBySeatTypeId(seatTypeId: string): Promise<SeatTypePriceHistory | null> {
    return this.repository.findOne({ where: { seatTypeId, endDate: IsNull() }, relations: { seatType: true } });
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
