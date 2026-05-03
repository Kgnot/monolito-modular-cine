import { Injectable } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import { InvoiceItemSnack } from '@modules/billing/persistence/local/entity';
import { City } from '@database/region';
import { GeoRepositoryFactoryImpl } from '@modules/billing/persistence/factory';
import { BillingMapper, InvoiceItemSnackDto } from '..';
import type { InvoiceItemSnackService } from '../invoice-item-snack.service';

@Injectable()
export class InvoiceItemSnackServiceImpl implements InvoiceItemSnackService {
  constructor(
    private readonly factory: GeoRepositoryFactoryImpl,
    private readonly mapper: BillingMapper,
  ) {}

  async findAll(city: City): Promise<Result<InvoiceItemSnackDto[]>> {
    const repository = this.factory.forCity(city).invoiceItemSnackRepository();
    return this.mapper.mapResultList(await repository.findAll(), (invoiceItemSnack) => this.mapper.toDto(InvoiceItemSnackDto, invoiceItemSnack));
  }

  async findByInvoiceItemId(city: City, invoiceItemId: string): Promise<Result<InvoiceItemSnackDto>> {
    const repository = this.factory.forCity(city).invoiceItemSnackRepository();
    return this.mapper.mapResult(await repository.findByInvoiceItemId(invoiceItemId), (invoiceItemSnack) => this.mapper.toDto(InvoiceItemSnackDto, invoiceItemSnack));
  }

  async findBySnackOrderId(city: City, snackOrderId: string): Promise<Result<InvoiceItemSnackDto[]>> {
    const repository = this.factory.forCity(city).invoiceItemSnackRepository();
    return this.mapper.mapResultList(await repository.findBySnackOrderId(snackOrderId), (invoiceItemSnack) => this.mapper.toDto(InvoiceItemSnackDto, invoiceItemSnack));
  }

  async save(city: City, invoiceItemSnack: InvoiceItemSnackDto): Promise<Result<InvoiceItemSnackDto>> {
    const repository = this.factory.forCity(city).invoiceItemSnackRepository();
    const entity = this.mapper.toEntity(InvoiceItemSnack, invoiceItemSnack);
    return this.mapper.mapResult(await repository.save(entity), (savedInvoiceItemSnack) => this.mapper.toDto(InvoiceItemSnackDto, savedInvoiceItemSnack));
  }

  deleteByInvoiceItemId(city: City, invoiceItemId: string): Promise<Result<void>> {
    const repository = this.factory.forCity(city).invoiceItemSnackRepository();
    return repository.deleteByInvoiceItemId(invoiceItemId);
  }
}