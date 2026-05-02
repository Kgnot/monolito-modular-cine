import { Injectable } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import { Invoice } from '@modules/billing/persistence/local/entity';
import { City } from '@database/region';
import { GeoRepositoryFactoryImpl } from '@modules/billing/persistence/factory';
import { BillingMapper, InvoiceDto } from '..';
import type { InvoiceService } from '../invoice.service';

@Injectable()
export class InvoiceServiceImpl implements InvoiceService {
  constructor(
    private readonly factory: GeoRepositoryFactoryImpl,
    private readonly mapper: BillingMapper,
  ) {}

  async findAll(city: City): Promise<Result<InvoiceDto[]>> {
    const repository = this.factory.forCity(city).invoiceRepository();
    return this.mapper.mapResultList(await repository.findAll(), (invoice) => this.mapper.toDto(InvoiceDto, invoice));
  }

  async findById(city: City, id: string): Promise<Result<InvoiceDto>> {
    const repository = this.factory.forCity(city).invoiceRepository();
    return this.mapper.mapResult(await repository.findById(id), (invoice) => this.mapper.toDto(InvoiceDto, invoice));
  }

  async findBySaleId(city: City, saleId: string): Promise<Result<InvoiceDto[]>> {
    const repository = this.factory.forCity(city).invoiceRepository();
    return this.mapper.mapResultList(await repository.findBySaleId(saleId), (invoice) => this.mapper.toDto(InvoiceDto, invoice));
  }

  async findByInvoiceNumber(city: City, invoiceNumber: string): Promise<Result<InvoiceDto>> {
    const repository = this.factory.forCity(city).invoiceRepository();
    return this.mapper.mapResult(await repository.findByInvoiceNumber(invoiceNumber), (invoice) => this.mapper.toDto(InvoiceDto, invoice));
  }

  async save(city: City, invoice: InvoiceDto): Promise<Result<InvoiceDto>> {
    const repository = this.factory.forCity(city).invoiceRepository();
    const entity = this.mapper.toEntity(Invoice, invoice);
    return this.mapper.mapResult(await repository.save(entity), (savedInvoice) => this.mapper.toDto(InvoiceDto, savedInvoice));
  }

  deleteById(city: City, id: string): Promise<Result<void>> {
    const repository = this.factory.forCity(city).invoiceRepository();
    return repository.deleteById(id);
  }
}