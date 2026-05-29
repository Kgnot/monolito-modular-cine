import { City } from '@database/region';
import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import type { QueryRunner } from 'typeorm';

export interface UnitOfWork {
  execute<T>(
    work: (queryRunner: QueryRunner) => Promise<T>,
  ): Promise<T>;
}

@Injectable()
export class TypeOrmUnitOfWork implements UnitOfWork {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  async execute<T>(
    work: (queryRunner: QueryRunner) => Promise<T>,
  ): Promise<T> {
    const qr = await this.geoDataSource.createQueryRunner(City.CENTRAL);
    await qr.startTransaction();

    try {
      const result = await work(qr);
      await qr.commitTransaction();
      return result;
    } catch (error) {
      await qr.rollbackTransaction();
      throw error;
    } finally {
      await qr.release();
    }
  }
}
