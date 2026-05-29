import { Result } from '@shared/utils/Result';
import { InvoiceItem } from '../entity';

export interface InvoiceItemRepository {
  findAll(): Promise<Result<InvoiceItem[]>>;
  findById(id: string): Promise<Result<InvoiceItem>>;
  findByInvoiceId(invoiceId: string): Promise<Result<InvoiceItem[]>>;
  findByTypeId(typeId: number): Promise<Result<InvoiceItem[]>>;
  save(invoiceItem: InvoiceItem): Promise<Result<InvoiceItem>>;
  deleteById(id: string): Promise<Result<void>>;
}