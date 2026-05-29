import { Injectable } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import { Sale } from '@modules/billing/persistence/local/entity';
import { City } from '@database/region';
import { GeoRepositoryFactoryImpl } from '@modules/billing/persistence/factory';
import { SaleDto } from '..';
import { BillingMapper } from '..';
import type { SaleService } from '../sale.service';

@Injectable()
export class SaleServiceImpl implements SaleService {
  constructor(
    private readonly factory: GeoRepositoryFactoryImpl,
    private readonly mapper: BillingMapper,
  ) {}

  async findAll(city: City): Promise<Result<SaleDto[]>> {
    const repository = this.factory.forCity(city).saleRepository();
    return this.mapper.mapResultList(await repository.findAll(), (sale) => this.mapper.toDto(SaleDto, sale));
  }

  async findById(city: City, id: string): Promise<Result<SaleDto>> {
    const repository = this.factory.forCity(city).saleRepository();
    return this.mapper.mapResult(await repository.findById(id), (sale) => this.mapper.toDto(SaleDto, sale));
  }

  async findByCustomerId(city: City, customerId: string): Promise<Result<SaleDto[]>> {
    const repository = this.factory.forCity(city).saleRepository();
    return this.mapper.mapResultList(await repository.findByCustomerId(customerId), (sale) => this.mapper.toDto(SaleDto, sale));
  }

  async save(city: City, sale: SaleDto): Promise<Result<SaleDto>> {
    const repository = this.factory.forCity(city).saleRepository();
    const entity = this.mapper.toEntity(Sale, sale);
    return this.mapper.mapResult(await repository.save(entity), (savedSale) => this.mapper.toDto(SaleDto, savedSale));
  }

  deleteById(city: City, id: string): Promise<Result<void>> {
    const repository = this.factory.forCity(city).saleRepository();
    return repository.deleteById(id);
  }
}