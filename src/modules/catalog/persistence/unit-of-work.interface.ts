/**
 * Unit of Work para operaciones transaccionales en catálogo
 */
export interface ICatalogUnitOfWork {
  execute<T>(fn: () => Promise<T>): Promise<T>;
  commit(): Promise<void>;
  rollback(): Promise<void>;
  isActive(): boolean;
}

export const CATALOG_UNIT_OF_WORK = Symbol('CATALOG_UNIT_OF_WORK');
