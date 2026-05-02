import { Injectable } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import { InvoiceItem } from '@modules/billing/persistence/local/entity';
import { City } from '@database/region';
import { GeoRepositoryFactoryImpl } from '@modules/billing/persistence/factory';
import { BillingMapper, InvoiceItemDto } from '..';
import type { InvoiceItemService } from '../invoice-item.service';

@Injectable()
export class InvoiceItemServiceImpl implements InvoiceItemService {
  constructor(
    private readonly factory: GeoRepositoryFactoryImpl,
    private readonly mapper: BillingMapper,
  ) {}

  async findAll(city: City): Promise<Result<InvoiceItemDto[]>> {
    const repository = this.factory.forCity(city).invoiceItemRepository();
    return this.mapper.mapResultList(await repository.findAll(), (invoiceItem) => this.mapper.toDto(InvoiceItemDto, invoiceItem));
  }

  async findById(city: City, id: string): Promise<Result<InvoiceItemDto>> {
    const repository = this.factory.forCity(city).invoiceItemRepository();
    return this.mapper.mapResult(await repository.findById(id), (invoiceItem) => this.mapper.toDto(InvoiceItemDto, invoiceItem));
  }

  async findByInvoiceId(city: City, invoiceId: string): Promise<Result<InvoiceItemDto[]>> {
    const repository = this.factory.forCity(city).invoiceItemRepository();
    return this.mapper.mapResultList(await repository.findByInvoiceId(invoiceId), (invoiceItem) => this.mapper.toDto(InvoiceItemDto, invoiceItem));
  }

  async findByTypeId(city: City, typeId: number): Promise<Result<InvoiceItemDto[]>> {
    const repository = this.factory.forCity(city).invoiceItemRepository();
    return this.mapper.mapResultList(await repository.findByTypeId(typeId), (invoiceItem) => this.mapper.toDto(InvoiceItemDto, invoiceItem));
  }

  async save(city: City, invoiceItem: InvoiceItemDto): Promise<Result<InvoiceItemDto>> {
    const repository = this.factory.forCity(city).invoiceItemRepository();
    const entity = this.mapper.toEntity(InvoiceItem, invoiceItem);
    return this.mapper.mapResult(await repository.save(entity), (savedInvoiceItem) => this.mapper.toDto(InvoiceItemDto, savedInvoiceItem));
  }

  deleteById(city: City, id: string): Promise<Result<void>> {
    const repository = this.factory.forCity(city).invoiceItemRepository();
    return repository.deleteById(id);
  }
}