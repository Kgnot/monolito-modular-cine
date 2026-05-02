import { Result } from '@shared/utils/Result';
import { InvoiceItemSnack } from '../entity';

export interface InvoiceItemSnackRepository {
  findAll(): Promise<Result<InvoiceItemSnack[]>>;
  findByInvoiceItemId(invoiceItemId: string): Promise<Result<InvoiceItemSnack>>;
  findBySnackOrderId(snackOrderId: string): Promise<Result<InvoiceItemSnack[]>>;
  save(invoiceItemSnack: InvoiceItemSnack): Promise<Result<InvoiceItemSnack>>;
  deleteByInvoiceItemId(invoiceItemId: string): Promise<Result<void>>;
}