import { Injectable, Optional } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { IsNull } from 'typeorm';
import { SeatTypePriceHistory } from '../../entity/seatTypePriceHistory.entity';
import { SeatTypePriceHistoryRepository } from '../interface/seatTypePriceHistory.repository.interface';
import { City } from '../../../../../database/region';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class TypeOrmSeatTypePriceHistoryRepository implements SeatTypePriceHistoryRepository {

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
    @Optional() private readonly city: City = City.CENTRAL,
    @Optional() private readonly queryRunner?: QueryRunner,
  ) {}

  private getRepository() {
    return this.geoDatasourceService.getRepository(SeatTypePriceHistory, this.city, this.queryRunner);
  }

  async save(seatTypePriceHistory: SeatTypePriceHistory): Promise<SeatTypePriceHistory> {
    return this.getRepository().save(seatTypePriceHistory);
  }

  async findById(id: string): Promise<SeatTypePriceHistory | null> {
    return this.getRepository().findOne({ where: { id }, relations: { seatType: true } });
  }

  async findAll(): Promise<SeatTypePriceHistory[]> {
    return this.getRepository().find({ relations: { seatType: true }, order: { startDate: 'DESC' } });
  }

  async findBySeatTypeId(seatTypeId: string): Promise<SeatTypePriceHistory[]> {
    return this.getRepository().find({ where: { seatTypeId: Number(seatTypeId) }, relations: { seatType: true }, order: { startDate: 'DESC' } });
  }

  async findCurrentBySeatTypeId(seatTypeId: string): Promise<SeatTypePriceHistory | null> {
    return this.getRepository().findOne({ where: { seatTypeId: Number(seatTypeId), endDate: IsNull() }, relations: { seatType: true } });
  }

  async delete(id: string): Promise<void> {
    await this.getRepository().delete(id);
  }
}
