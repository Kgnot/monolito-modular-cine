import { SagaOrderState } from '@/saga/booking/domain/saga.types';
import { SagaOrderEntity } from '../entity/saga-order.entity';

export interface SagaOrderRepository {
  save(entity: SagaOrderEntity): Promise<SagaOrderEntity>;
  findBySaleId(saleId: string): Promise<SagaOrderEntity | null>;
  findActiveByCustomerId(customerId: string): Promise<SagaOrderEntity[]>;
  findCompletedByCustomerId(customerId: string): Promise<SagaOrderEntity[]>;
  findActiveBySaleId(saleId: string): Promise<SagaOrderEntity | null>;
  transition(
    sagaId: string,
    newState: SagaOrderState,
    patch: Partial<SagaOrderEntity['data']>,
  ): Promise<SagaOrderEntity>;
}