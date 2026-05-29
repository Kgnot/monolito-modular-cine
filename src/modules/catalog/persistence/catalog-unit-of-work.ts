import { Injectable } from '@nestjs/common';
import { ICatalogUnitOfWork } from './unit-of-work.interface';

/**
 * Implementación de Unit of Work para Catálogo
 * Maneja transacciones por repositorio
 */
@Injectable()
export class CatalogUnitOfWork implements ICatalogUnitOfWork {
  async execute<T>(fn: () => Promise<T>): Promise<T> {
    return fn();
  }

  getCurrentQueryRunner(): any {
    return undefined;
  }

  async commit(): Promise<void> {
    return;
  }

  async rollback(): Promise<void> {
    return;
  }

  isActive(): boolean {
    return false;
  }
}
