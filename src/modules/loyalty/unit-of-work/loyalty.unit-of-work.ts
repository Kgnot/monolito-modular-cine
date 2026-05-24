import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '../../../database/geo-datasource.service';
import { City } from '../../../database/region';
import { QueryRunner } from 'typeorm/browser';

export type TransactionCallback<T> = (manager: any) => Promise<T>;

export interface LoyaltyUnitOfWork {
  executeTransactional<T>(city: City, callback: TransactionCallback<T>): Promise<T>;
}

@Injectable()
export class LoyaltyUnitOfWorkImpl implements LoyaltyUnitOfWork {
  constructor(private readonly geoDs: GeoDatasourceService) {}

  async executeTransactional<T>(city: City, callback: TransactionCallback<T>): Promise<T> {
    const qr: QueryRunner = await this.geoDs.createQueryRunner(city) as any;
    try {
      await qr.startTransaction();
      const result = await callback(qr.manager);
      await qr.commitTransaction();
      return result;
    } catch (err) {
      try { await qr.rollbackTransaction(); } catch (_) { /* ignore */ }
      throw err;
    } finally {
      try { await qr.release(); } catch (_) { /* ignore */ }
    }
  }
}
