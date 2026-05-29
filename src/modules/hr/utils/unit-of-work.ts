import { City } from '@database/region';
import { Injectable } from '@nestjs/common';
import { CityRepositoryFactory } from '@modules/hr/persistence/repository/factory/geo-city-repository.factory';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { CityRepositoryFactoryImpl } from '@modules/hr/persistence/repository/factory/city-repository.factory';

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
      const factory = new CityRepositoryFactoryImpl(
        this.geoDataSource,
        city,
        qr,
      );
      const result = await work(factory);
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
