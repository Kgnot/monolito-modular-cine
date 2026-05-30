import { City } from '@database/region';
import { CityRepositoryFactory } from '@modules/scheduling/persistence/factory/geo-city-repository.factory';
import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { CityRepositoryFactoryImpl } from '@modules/scheduling/persistence/factory/CityRepository.factory.impl';

export interface UnitOfWork {
  execute<T>(
    city: City,
    work: (factory: CityRepositoryFactory) => Promise<T>,
  ): Promise<T>;
}

@Injectable()
export class TypeOrmUnitOfWork implements UnitOfWork {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  async execute<T>(
    city: City,
    work: (factory: CityRepositoryFactory) => Promise<T>,
  ): Promise<T> {
    const qr = await this.geoDataSource.createQueryRunner(city);
    await qr.startTransaction();
    try {
      await qr.query(`SET LOCAL statement_timeout = '5000'`);
      const factory = new CityRepositoryFactoryImpl(
        this.geoDataSource,
        city,
        qr,
      );
      const result = await work(factory);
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

export const SCHEDULING_UNIT_OF_WORK = Symbol('UNIT_OF_WORK');
