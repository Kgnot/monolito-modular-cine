import { Result } from '@shared/utils/Result';
import { InvoiceItemTicketDto } from '.';
import { City } from '@database/region';

export interface InvoiceItemTicketService {
  findAll(city: City): Promise<Result<InvoiceItemTicketDto[]>>;
  findByInvoiceItemId(city: City, invoiceItemId: string): Promise<Result<InvoiceItemTicketDto>>;
  findByTicketId(city: City, ticketId: string): Promise<Result<InvoiceItemTicketDto[]>>;
  save(city: City, invoiceItemTicket: InvoiceItemTicketDto): Promise<Result<InvoiceItemTicketDto>>;
  deleteByInvoiceItemId(city: City, invoiceItemId: string): Promise<Result<void>>;
}