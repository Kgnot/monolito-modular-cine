import { Injectable } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import { InvoiceItemTicket } from '@modules/billing/persistence/local/entity';
import { City } from '@database/region';
import { GeoRepositoryFactoryImpl } from '@modules/billing/persistence/factory';
import { BillingMapper, InvoiceItemTicketDto } from '..';
import type { InvoiceItemTicketService } from '../invoice-item-ticket.service';

@Injectable()
export class InvoiceItemTicketServiceImpl implements InvoiceItemTicketService {
  constructor(
    private readonly factory: GeoRepositoryFactoryImpl,
    private readonly mapper: BillingMapper,
  ) {}

  async findAll(city: City): Promise<Result<InvoiceItemTicketDto[]>> {
    const repository = this.factory.forCity(city).invoiceItemTicketRepository();
    return this.mapper.mapResultList(await repository.findAll(), (invoiceItemTicket) => this.mapper.toDto(InvoiceItemTicketDto, invoiceItemTicket));
  }

  async findByInvoiceItemId(city: City, invoiceItemId: string): Promise<Result<InvoiceItemTicketDto>> {
    const repository = this.factory.forCity(city).invoiceItemTicketRepository();
    return this.mapper.mapResult(await repository.findByInvoiceItemId(invoiceItemId), (invoiceItemTicket) => this.mapper.toDto(InvoiceItemTicketDto, invoiceItemTicket));
  }

  async findByTicketId(city: City, ticketId: string): Promise<Result<InvoiceItemTicketDto[]>> {
    const repository = this.factory.forCity(city).invoiceItemTicketRepository();
    return this.mapper.mapResultList(await repository.findByTicketId(ticketId), (invoiceItemTicket) => this.mapper.toDto(InvoiceItemTicketDto, invoiceItemTicket));
  }

  async save(city: City, invoiceItemTicket: InvoiceItemTicketDto): Promise<Result<InvoiceItemTicketDto>> {
    const repository = this.factory.forCity(city).invoiceItemTicketRepository();
    const entity = this.mapper.toEntity(InvoiceItemTicket, invoiceItemTicket);
    return this.mapper.mapResult(await repository.save(entity), (savedInvoiceItemTicket) => this.mapper.toDto(InvoiceItemTicketDto, savedInvoiceItemTicket));
  }

  deleteByInvoiceItemId(city: City, invoiceItemId: string): Promise<Result<void>> {
    const repository = this.factory.forCity(city).invoiceItemTicketRepository();
    return repository.deleteByInvoiceItemId(invoiceItemId);
  }
}