import { Injectable } from '@nestjs/common';
import { CityRepositoryFactory } from '@modules/hr/persistence/repository/factory/geo-city-repository.factory';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class CityRepositoryFactoryImpl implements CityRepositoryFactory {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private queryRunner?: QueryRunner,
  ) {}

  static async create(geoDataSource: GeoDatasourceService, city: City) {
    const qr = await geoDataSource.createQueryRunner(city);
    await qr.startTransaction();

    return new CityRepositoryFactoryImpl(geoDataSource, city, qr);
  }
}
