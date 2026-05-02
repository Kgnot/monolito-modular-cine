import { Result } from '@shared/utils/Result';
import { InvoiceDto } from '.';
import { City } from '@database/region';

export interface InvoiceService {
  findAll(city: City): Promise<Result<InvoiceDto[]>>;
  findById(city: City, id: string): Promise<Result<InvoiceDto>>;
  findBySaleId(city: City, saleId: string): Promise<Result<InvoiceDto[]>>;
  findByInvoiceNumber(city: City, invoiceNumber: number): Promise<Result<InvoiceDto>>;
  save(city: City, invoice: InvoiceDto): Promise<Result<InvoiceDto>>;
  deleteById(city: City, id: string): Promise<Result<void>>;
}