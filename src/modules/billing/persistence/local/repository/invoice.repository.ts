import { Result } from '@shared/utils/Result';
import { Invoice } from '../entity';

export interface InvoiceRepository {
  findAll(): Promise<Result<Invoice[]>>;
  findById(id: string): Promise<Result<Invoice>>;
  findBySaleId(saleId: string): Promise<Result<Invoice[]>>;
  findByInvoiceNumber(invoiceNumber: string): Promise<Result<Invoice>>;
  save(invoice: Invoice): Promise<Result<Invoice>>;
  deleteById(id: string): Promise<Result<void>>;
}