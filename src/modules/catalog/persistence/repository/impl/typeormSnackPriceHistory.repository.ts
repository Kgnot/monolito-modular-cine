import { Injectable, Optional } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { IsNull } from 'typeorm';
import { SnackPriceHistory } from '../../entity/snackPriceHistory.entity';
import { SnackPriceHistoryRepository } from '../interface/snackPriceHistory.repository.interface';
import { City } from '../../../../../database/region';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class TypeOrmSnackPriceHistoryRepository implements SnackPriceHistoryRepository {

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
    @Optional() private readonly city: City = City.CENTRAL,
    @Optional() private readonly queryRunner?: QueryRunner,
  ) {}

  private getRepository() {
    return this.geoDatasourceService.getRepository(SnackPriceHistory, this.city, this.queryRunner);
  }

  async save(snackPriceHistory: SnackPriceHistory): Promise<SnackPriceHistory> {
    return this.getRepository().save(snackPriceHistory);
  }

  async findById(id: string): Promise<SnackPriceHistory | null> {
    return this.getRepository().findOne({ where: { id }, relations: { snack: true } });
  }

  async findAll(): Promise<SnackPriceHistory[]> {
    return this.getRepository().find({ relations: { snack: true }, order: { startDate: 'DESC' } });
  }

  async findBySnackId(snackId: string): Promise<SnackPriceHistory[]> {
    return this.getRepository().find({ where: { snackId }, relations: { snack: true }, order: { startDate: 'DESC' } });
  }

  async findCurrentBySnackId(snackId: string): Promise<SnackPriceHistory | null> {
    return this.getRepository().findOne({ where: { snackId, endDate: IsNull() }, relations: { snack: true } });
  }

  async delete(id: string): Promise<void> {
    await this.getRepository().delete(id);
  }
}
