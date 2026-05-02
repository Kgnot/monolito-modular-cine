import { Injectable } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import { PaymentStatus } from '@modules/billing/persistence/local/entity';
import { City } from '@database/region';
import { GeoRepositoryFactoryImpl } from '@modules/billing/persistence/factory';
import { BillingMapper, PaymentStatusDto } from '..';
import type { PaymentStatusService } from '../payment-status.service';

@Injectable()
export class PaymentStatusServiceImpl implements PaymentStatusService {
  constructor(
    private readonly factory: GeoRepositoryFactoryImpl,
    private readonly mapper: BillingMapper,
  ) {}

  async findAll(city: City): Promise<Result<PaymentStatusDto[]>> {
    const repository = this.factory.forCity(city).paymentStatusRepository();
    return this.mapper.mapResultList(await repository.findAll(), (paymentStatus) => this.mapper.toDto(PaymentStatusDto, paymentStatus));
  }

  async findById(city: City, id: number): Promise<Result<PaymentStatusDto>> {
    const repository = this.factory.forCity(city).paymentStatusRepository();
    return this.mapper.mapResult(await repository.findById(id), (paymentStatus) => this.mapper.toDto(PaymentStatusDto, paymentStatus));
  }

  async findByCode(city: City, code: string): Promise<Result<PaymentStatusDto>> {
    const repository = this.factory.forCity(city).paymentStatusRepository();
    return this.mapper.mapResult(await repository.findByCode(code), (paymentStatus) => this.mapper.toDto(PaymentStatusDto, paymentStatus));
  }

  async save(city: City, paymentStatus: PaymentStatusDto): Promise<Result<PaymentStatusDto>> {
    const repository = this.factory.forCity(city).paymentStatusRepository();
    const entity = this.mapper.toEntity(PaymentStatus, paymentStatus);
    return this.mapper.mapResult(await repository.save(entity), (savedPaymentStatus) => this.mapper.toDto(PaymentStatusDto, savedPaymentStatus));
  }

  deleteById(city: City, id: number): Promise<Result<void>> {
    const repository = this.factory.forCity(city).paymentStatusRepository();
    return repository.deleteById(id);
  }
}