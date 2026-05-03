// order data
import {
  SagaBookingCustomer, SagaBookingInvoice, SagaBookingPayment,
  SagaBookingSeat,
  SagaBookingShow,
  SagaBookingSnacks,
  SagaOrderState, SagaBookingTicket,
} from '@/saga/booking/entity/saga.types';
import { City } from '@database/region';
import { SagaIdEntity } from '@/saga/booking/entity/saga-id.entity';

export interface SagaBookingData {
  // Correlación
  city: City;
  saleId: string;
  customer: SagaBookingCustomer;
  state: SagaOrderState;
  show?: SagaBookingShow;
  seat?: SagaBookingSeat[];
  reservedUntil?: string;      // ISO string
  snacks?: SagaBookingSnacks[];
  payment?: SagaBookingPayment;
  ticket?: SagaBookingTicket;
  invoice?: SagaBookingInvoice;
  // Trazabilidad
  failureReason?: string;
  failedAt?: string;           // ISO string
  createdAt: string;           // ISO string
  updatedAt: string;           // ISO string
}

export class SagaBookingEntity {
  private constructor(
    public id: SagaIdEntity,
    public data: SagaBookingData,
  ) {
  }

  public static create() {
    const id = SagaIdEntity.create();
    return new SagaBookingEntity(id, {} as SagaBookingData);
  }
}