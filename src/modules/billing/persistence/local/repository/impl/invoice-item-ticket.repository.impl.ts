import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { InvoiceItemTicket } from '../../entity';
import type { InvoiceItemTicketRepository } from '../invoice-item-ticket.repository';
import { LocalRepositoryBase } from './local-repository.base';

@Injectable()
export class InvoiceItemTicketRepositoryImpl extends LocalRepositoryBase implements InvoiceItemTicketRepository {
  constructor(geoDatasource: GeoDatasourceService, city: City, queryRunner?: QueryRunner) {
    super(geoDatasource, city, queryRunner);
  }

  findAll() {
    return super.findAllEntities(InvoiceItemTicket);
  }

  findByInvoiceItemId(invoiceItemId: string) {
    return super.findOneEntity(InvoiceItemTicket, { invoiceItemId });
  }

  findByTicketId(ticketId: string) {
    return super.findManyEntities(InvoiceItemTicket, { ticketId });
  }

  save(invoiceItemTicket: InvoiceItemTicket) {
    return super.saveEntity(InvoiceItemTicket, invoiceItemTicket);
  }

  deleteByInvoiceItemId(invoiceItemId: string) {
    return super.deleteEntity(InvoiceItemTicket, { invoiceItemId });
  }
}