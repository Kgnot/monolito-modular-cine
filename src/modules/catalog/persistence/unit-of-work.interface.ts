import { CatalogRepositoryFactory } from './repository/factory/catalog.repository.factory';
import { City } from '../../../database/region';

/**
 * Unit of Work para operaciones transaccionales en catálogo
 */
export interface ICatalogUnitOfWork {
  execute<T>(
    city: City,
    work: (factory: CatalogRepositoryFactory) => Promise<T>,
  ): Promise<T>;
}

export const CATALOG_UNIT_OF_WORK = Symbol('CATALOG_UNIT_OF_WORK');
