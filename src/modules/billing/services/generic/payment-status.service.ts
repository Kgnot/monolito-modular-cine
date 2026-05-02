import { Result } from '@shared/utils/Result';
import { PaymentStatusDto } from '.';
import { City } from '@database/region';

export interface PaymentStatusService {
  findAll(city: City): Promise<Result<PaymentStatusDto[]>>;
  findById(city: City, id: number): Promise<Result<PaymentStatusDto>>;
  findByCode(city: City, code: string): Promise<Result<PaymentStatusDto>>;
  save(city: City, paymentStatus: PaymentStatusDto): Promise<Result<PaymentStatusDto>>;
  deleteById(city: City, id: number): Promise<Result<void>>;
}