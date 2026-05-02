import { Result } from '@shared/utils/Result';
import { InvoiceItemSnackDto } from '.';
import { City } from '@database/region';

export interface InvoiceItemSnackService {
  findAll(city: City): Promise<Result<InvoiceItemSnackDto[]>>;
  findByInvoiceItemId(city: City, invoiceItemId: string): Promise<Result<InvoiceItemSnackDto>>;
  findBySnackOrderId(city: City, snackOrderId: string): Promise<Result<InvoiceItemSnackDto[]>>;
  save(city: City, invoiceItemSnack: InvoiceItemSnackDto): Promise<Result<InvoiceItemSnackDto>>;
  deleteByInvoiceItemId(city: City, invoiceItemId: string): Promise<Result<void>>;
}