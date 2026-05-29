import { Result } from '@shared/utils/Result';
import { PaymentMethodDto } from '.';
import { City } from '@database/region';

export interface PaymentMethodService {
  findAll(city: City): Promise<Result<PaymentMethodDto[]>>;
  findById(city: City, id: number): Promise<Result<PaymentMethodDto>>;
  findByCode(city: City, code: string): Promise<Result<PaymentMethodDto>>;
  save(city: City, paymentMethod: PaymentMethodDto): Promise<Result<PaymentMethodDto>>;
  deleteById(city: City, id: number): Promise<Result<void>>;
}