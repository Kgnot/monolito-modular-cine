import { Result } from '@shared/utils/Result';
import { PaymentMethod } from '../entity';

export interface PaymentMethodRepository {
  findAll(): Promise<Result<PaymentMethod[]>>;
  findById(id: number): Promise<Result<PaymentMethod>>;
  findByCode(code: string): Promise<Result<PaymentMethod>>;
  save(paymentMethod: PaymentMethod): Promise<Result<PaymentMethod>>;
  deleteById(id: number): Promise<Result<void>>;
}