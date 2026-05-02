import { Result } from '@shared/utils/Result';
import { InvoiceItemTicket } from '../entity';

export interface InvoiceItemTicketRepository {
  findAll(): Promise<Result<InvoiceItemTicket[]>>;
  findByInvoiceItemId(invoiceItemId: string): Promise<Result<InvoiceItemTicket>>;
  findByTicketId(ticketId: string): Promise<Result<InvoiceItemTicket[]>>;
  save(invoiceItemTicket: InvoiceItemTicket): Promise<Result<InvoiceItemTicket>>;
  deleteByInvoiceItemId(invoiceItemId: string): Promise<Result<void>>;
}