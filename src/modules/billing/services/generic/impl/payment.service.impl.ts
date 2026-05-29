import { Injectable } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import { Payment } from '@modules/billing/persistence/local/entity';
import { City } from '@database/region';
import { GeoRepositoryFactoryImpl } from '@modules/billing/persistence/factory';
import { BillingMapper, PaymentDto } from '..';
import type { PaymentService } from '../payment.service';

@Injectable()
export class PaymentServiceImpl implements PaymentService {
  constructor(
    private readonly factory: GeoRepositoryFactoryImpl,
    private readonly mapper: BillingMapper,
  ) {}

  async findAll(city: City): Promise<Result<PaymentDto[]>> {
    const repository = this.factory.forCity(city).paymentRepository();
    return this.mapper.mapResultList(await repository.findAll(), (payment) => this.mapper.toDto(PaymentDto, payment));
  }

  async findById(city: City, id: string): Promise<Result<PaymentDto>> {
    const repository = this.factory.forCity(city).paymentRepository();
    return this.mapper.mapResult(await repository.findById(id), (payment) => this.mapper.toDto(PaymentDto, payment));
  }

  async findBySaleId(city: City, saleId: string): Promise<Result<PaymentDto[]>> {
    const repository = this.factory.forCity(city).paymentRepository();
    return this.mapper.mapResultList(await repository.findBySaleId(saleId), (payment) => this.mapper.toDto(PaymentDto, payment));
  }

  async findByMethodId(city: City, methodId: number): Promise<Result<PaymentDto[]>> {
    const repository = this.factory.forCity(city).paymentRepository();
    return this.mapper.mapResultList(await repository.findByMethodId(methodId), (payment) => this.mapper.toDto(PaymentDto, payment));
  }

  async findByStatusId(city: City, statusId: number): Promise<Result<PaymentDto[]>> {
    const repository = this.factory.forCity(city).paymentRepository();
    return this.mapper.mapResultList(await repository.findByStatusId(statusId), (payment) => this.mapper.toDto(PaymentDto, payment));
  }

  async save(city: City, payment: PaymentDto): Promise<Result<PaymentDto>> {
    const repository = this.factory.forCity(city).paymentRepository();
    const entity = this.mapper.toEntity(Payment, payment);
    return this.mapper.mapResult(await repository.save(entity), (savedPayment) => this.mapper.toDto(PaymentDto, savedPayment));
  }

  deleteById(city: City, id: string): Promise<Result<void>> {
    const repository = this.factory.forCity(city).paymentRepository();
    return repository.deleteById(id);
  }
}