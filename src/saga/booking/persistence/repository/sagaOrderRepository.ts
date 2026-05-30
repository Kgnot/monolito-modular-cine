import {
  SagaBookingData,
  SagaBookingEntity,
} from '@/saga/booking/domain/saga.domain';
import { SagaOrderState } from '@/saga/booking/domain/saga.types';
import { SagaId } from '@/saga/booking/domain/saga.id';


export interface SagaOrderRepository {
  save(saga: SagaBookingEntity): Promise<SagaBookingEntity>;

  findBySaleId(saleId: string): Promise<SagaBookingEntity | null>;

  findActiveByCustomerId(customerId: string): Promise<SagaBookingEntity | null>;

  transition(
    sagaId: SagaId,
    newState: SagaOrderState,
    patch: Partial<SagaBookingData>,
  ): Promise<SagaBookingEntity>;
}