import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { Invoice } from '../../entity';
import type { InvoiceRepository } from '../invoice.repository';
import { LocalRepositoryBase } from './local-repository.base';

@Injectable()
export class InvoiceRepositoryImpl extends LocalRepositoryBase implements InvoiceRepository {
  constructor(geoDatasource: GeoDatasourceService, city: City, queryRunner?: QueryRunner) {
    super(geoDatasource, city, queryRunner);
  }

  findAll() {
    return super.findAllEntities(Invoice);
  }

  findById(id: string) {
    return super.findOneEntity(Invoice, { id });
  }

  findBySaleId(saleId: string) {
    return super.findManyEntities(Invoice, { saleId });
  }

  findByInvoiceNumber(invoiceNumber: string) {
    return super.findOneEntity(Invoice, { invoiceNumber });
  }

  save(invoice: Invoice) {
    return super.saveEntity(Invoice, invoice);
  }

  deleteById(id: string) {
    return super.deleteEntity(Invoice, { id });
  }
}