import { Result } from '@shared/utils/Result';
import { InvoiceItemDto } from '.';
import { City } from '@database/region';

export interface InvoiceItemService {
  findAll(city: City): Promise<Result<InvoiceItemDto[]>>;
  findById(city: City, id: string): Promise<Result<InvoiceItemDto>>;
  findByInvoiceId(city: City, invoiceId: string): Promise<Result<InvoiceItemDto[]>>;
  findByTypeId(city: City, typeId: number): Promise<Result<InvoiceItemDto[]>>;
  save(city: City, invoiceItem: InvoiceItemDto): Promise<Result<InvoiceItemDto>>;
  deleteById(city: City, id: string): Promise<Result<void>>;
}