import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { InvoiceItem } from '../../entity';
import type { InvoiceItemRepository } from '../invoice-item.repository';
import { LocalRepositoryBase } from './local-repository.base';

@Injectable()
export class InvoiceItemRepositoryImpl extends LocalRepositoryBase implements InvoiceItemRepository {
  constructor(geoDatasource: GeoDatasourceService, city: City, queryRunner?: QueryRunner) {
    super(geoDatasource, city, queryRunner);
  }

  findAll() {
    return super.findAllEntities(InvoiceItem);
  }

  findById(id: string) {
    return super.findOneEntity(InvoiceItem, { id });
  }

  findByInvoiceId(invoiceId: string) {
    return super.findManyEntities(InvoiceItem, { invoiceId });
  }

  findByTypeId(typeId: number) {
    return super.findManyEntities(InvoiceItem, { typeId });
  }

  save(invoiceItem: InvoiceItem) {
    return super.saveEntity(InvoiceItem, invoiceItem);
  }

  deleteById(id: string) {
    return super.deleteEntity(InvoiceItem, { id });
  }
}