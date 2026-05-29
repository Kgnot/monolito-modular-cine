import { Result } from '@shared/utils/Result';
import { PaymentDto } from '.';
import { City } from '@database/region';

export interface PaymentService {
  findAll(city: City): Promise<Result<PaymentDto[]>>;
  findById(city: City, id: string): Promise<Result<PaymentDto>>;
  findBySaleId(city: City, saleId: string): Promise<Result<PaymentDto[]>>;
  findByMethodId(city: City, methodId: number): Promise<Result<PaymentDto[]>>;
  findByStatusId(city: City, statusId: number): Promise<Result<PaymentDto[]>>;
  save(city: City, payment: PaymentDto): Promise<Result<PaymentDto>>;
  deleteById(city: City, id: string): Promise<Result<void>>;
}