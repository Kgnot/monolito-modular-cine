import { Injectable } from '@nestjs/common';
import { QueryRunner } from 'typeorm';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';

export const LOYALTY_UNIT_OF_WORK = Symbol('LoyaltyUnitOfWork');

@Injectable()
export class LoyaltyUnitOfWork {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  async execute<T>(work: (queryRunner: QueryRunner) => Promise<T>): Promise<T> {
    const qr = await this.geoDataSource.createQueryRunner(City.CENTRAL);
    await qr.startTransaction();
    try {
      const result = await work(qr);
      await qr.commitTransaction();
      return result;
    } catch (e) {
      await qr.rollbackTransaction();
      throw e;
    } finally {
      await qr.release();
    }
  }
}