import { Result } from '@shared/utils/Result';
import { PaymentStatus } from '../entity';

export interface PaymentStatusRepository {
  findAll(): Promise<Result<PaymentStatus[]>>;
  findById(id: number): Promise<Result<PaymentStatus>>;
  findByCode(code: string): Promise<Result<PaymentStatus>>;
  save(paymentStatus: PaymentStatus): Promise<Result<PaymentStatus>>;
  deleteById(id: number): Promise<Result<void>>;
}