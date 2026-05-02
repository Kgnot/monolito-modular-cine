import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { InvoiceItemSnack } from '../../entity';
import type { InvoiceItemSnackRepository } from '../invoice-item-snack.repository';
import { LocalRepositoryBase } from './local-repository.base';

@Injectable()
export class InvoiceItemSnackRepositoryImpl extends LocalRepositoryBase implements InvoiceItemSnackRepository {
  constructor(geoDatasource: GeoDatasourceService, city: City, queryRunner?: QueryRunner) {
    super(geoDatasource, city, queryRunner);
  }

  findAll() {
    return super.findAllEntities(InvoiceItemSnack);
  }

  findByInvoiceItemId(invoiceItemId: string) {
    return super.findOneEntity(InvoiceItemSnack, { invoiceItemId });
  }

  findBySnackOrderId(snackOrderId: string) {
    return super.findManyEntities(InvoiceItemSnack, { snackOrderId });
  }

  save(invoiceItemSnack: InvoiceItemSnack) {
    return super.saveEntity(InvoiceItemSnack, invoiceItemSnack);
  }

  deleteByInvoiceItemId(invoiceItemId: string) {
    return super.deleteEntity(InvoiceItemSnack, { invoiceItemId });
  }
}