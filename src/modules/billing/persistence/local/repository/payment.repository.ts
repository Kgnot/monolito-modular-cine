import { Result } from '@shared/utils/Result';
import { Payment } from '../entity';

export interface PaymentRepository {
  findAll(): Promise<Result<Payment[]>>;
  findById(id: string): Promise<Result<Payment>>;
  findBySaleId(saleId: string): Promise<Result<Payment[]>>;
  findByMethodId(methodId: number): Promise<Result<Payment[]>>;
  findByStatusId(statusId: number): Promise<Result<Payment[]>>;
  save(payment: Payment): Promise<Result<Payment>>;
  deleteById(id: string): Promise<Result<void>>;
}