import { Injectable } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import { PaymentMethod } from '@modules/billing/persistence/local/entity';
import { City } from '@database/region';
import { GeoRepositoryFactoryImpl } from '@modules/billing/persistence/factory';
import { BillingMapper, PaymentMethodDto } from '..';
import type { PaymentMethodService } from '../payment-method.service';

@Injectable()
export class PaymentMethodServiceImpl implements PaymentMethodService {
  constructor(
    private readonly factory: GeoRepositoryFactoryImpl,
    private readonly mapper: BillingMapper,
  ) { }

  async findAll(city: City): Promise<Result<PaymentMethodDto[]>> {
    const repository = this.factory.forCity(city).paymentMethodRepository();
    return this.mapper.mapResultList(await repository.findAll(), (paymentMethod) => this.mapper.toDto(PaymentMethodDto, paymentMethod));
  }

  async findById(city: City, id: number): Promise<Result<PaymentMethodDto>> {
    const repository = this.factory.forCity(city).paymentMethodRepository();
    return this.mapper.mapResult(await repository.findById(id), (paymentMethod) => this.mapper.toDto(PaymentMethodDto, paymentMethod));
  }

  async findByCode(city: City, code: string): Promise<Result<PaymentMethodDto>> {
    const repository = this.factory.forCity(city).paymentMethodRepository();
    return this.mapper.mapResult(await repository.findByCode(code), (paymentMethod) => this.mapper.toDto(PaymentMethodDto, paymentMethod));
  }

  // this one only use for exteranl things, no for this medium
  // TODO do an internal api to use it.
  async save(city: City, paymentMethod: PaymentMethodDto): Promise<Result<PaymentMethodDto>> {
    const repository = this.factory.forCity(city).paymentMethodRepository();
    const entity = this.mapper.toEntity(PaymentMethod, paymentMethod);
    return this.mapper.mapResult(await repository.save(entity), (savedPaymentMethod) => this.mapper.toDto(PaymentMethodDto, savedPaymentMethod));
  }

  deleteById(city: City, id: number): Promise<Result<void>> {
    const repository = this.factory.forCity(city).paymentMethodRepository();
    return repository.deleteById(id);
  }
}