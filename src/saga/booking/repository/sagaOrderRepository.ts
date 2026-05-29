import { SagaBookingData, SagaBookingEntity } from '@/saga/booking/entity/saga.entity';
import { SagaOrderState } from '@/saga/booking/entity/saga.types';
import { SagaIdEntity } from '@/saga/booking/entity/saga-id.entity';

export interface SagaOrderRepository {
  save(saga: SagaBookingEntity): Promise<SagaBookingEntity>;

  findBySaleId(saleId: string): Promise<SagaBookingEntity | null>;

  findActiveByCustomerId(customerId: string): Promise<SagaBookingEntity | null>;

  transition(
    sagaId: SagaIdEntity,
    newState: SagaOrderState,
    patch: Partial<SagaBookingData>,
  ): Promise<SagaBookingEntity>;
}