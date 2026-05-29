import { Injectable } from '@nestjs/common';
import { ICatalogUnitOfWork } from './unit-of-work.interface';
import { GeoDatasourceService } from '../../../database/geo-datasource.service';
import { CatalogRepositoryFactory } from './repository/factory/catalog.repository.factory';
import { CatalogRepositoryFactoryImpl } from './repository/factory/catalog.repository.factory.impl';
import { City } from '../../../database/region';

/**
 * Implementación de Unit of Work para Catálogo
 * Maneja transacciones atómicas usando QueryRunner
 */
@Injectable()
export class CatalogUnitOfWork implements ICatalogUnitOfWork {

  constructor(private readonly geoDatasource: GeoDatasourceService) {}

  async execute<T>(
    city: City,
    work: (factory: CatalogRepositoryFactory) => Promise<T>,
  ): Promise<T> {
    const qr = await this.geoDatasource.createQueryRunner(city);
    await qr.startTransaction();
    try {
      const factory = new CatalogRepositoryFactoryImpl(this.geoDatasource, city, qr);
      const result = await work(factory);
      await qr.commitTransaction();
      return result;
    } catch (err) {
      await qr.rollbackTransaction();
      throw err;
    } finally {
      await qr.release();
    }
  }
}
