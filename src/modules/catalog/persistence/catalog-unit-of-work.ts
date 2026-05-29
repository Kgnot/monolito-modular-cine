import { Injectable, Scope } from '@nestjs/common';
import { GeoDatasourceService } from '../../../database/geo-datasource.service';
import { City } from '../../../database/region';
import { ICatalogUnitOfWork } from './unit-of-work.interface';

/**
 * Implementación de Unit of Work para Catálogo
 * Maneja transacciones por repositorio
 */
@Injectable({ scope: Scope.REQUEST })
export class CatalogUnitOfWork implements ICatalogUnitOfWork {
  private queryRunners: Map<City, any> = new Map();
  private currentCity: City = City.CENTRAL;

  constructor(private readonly geoDatasourceService: GeoDatasourceService) {}

  /**
   * Establece la ciudad base para la transacción
   */
  setCity(city: City): void {
    this.currentCity = city;
  }

  /**
   * Ejecuta lógica dentro de una transacción
   */
  async execute<T>(fn: () => Promise<T>): Promise<T> {
    const qr = await this.geoDatasourceService.createQueryRunner(
      this.currentCity,
    );
    this.queryRunners.set(this.currentCity, qr);

    try {
      const result = await fn();
      await this.commit();
      return result;
    } catch (error) {
      await this.rollback();
      throw error;
    } finally {
      await qr.release();
      this.queryRunners.delete(this.currentCity);
    }
  }

  /**
   * Retorna el QueryRunner actual (para uso dentro de `execute`)
   */
  getCurrentQueryRunner(): any {
    return this.queryRunners.get(this.currentCity);
  }

  async commit(): Promise<void> {
    const qr = this.queryRunners.get(this.currentCity);
    if (qr && qr.isTransactionActive) {
      await qr.commitTransaction();
    }
  }

  async rollback(): Promise<void> {
    const qr = this.queryRunners.get(this.currentCity);
    if (qr && qr.isTransactionActive) {
      await qr.rollbackTransaction();
    }
  }

  isActive(): boolean {
    const qr = this.queryRunners.get(this.currentCity);
    return qr?.isTransactionActive ?? false;
  }
}
