import { SagaIdEntity } from '@/saga/booking/entity/saga-id.entity';
import {
  SagaBookingCustomer,
  SagaBookingInvoice,
  SagaBookingPayment,
  SagaBookingSeat,
  SagaBookingShow,
  SagaBookingSnacks,
  SagaBookingTicket,
  SagaOrderState,
} from '@/saga/booking/entity/saga.types';
import { City } from '@database/region';

export interface SagaBookingData {
  city: City;
  saleId: string;
  customer: SagaBookingCustomer;
  state: SagaOrderState;
  show?: SagaBookingShow;
  seat?: SagaBookingSeat[];
  reservedUntil?: string;
  snacks?: SagaBookingSnacks[];
  payment?: SagaBookingPayment;
  ticket?: SagaBookingTicket;
  invoice?: SagaBookingInvoice;
  failureReason?: string;
  failedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// Sólo los campos requeridos para crear una saga nueva
export interface CreateSagaProps {
  city: City;
  customer: SagaBookingCustomer;
  saleId: string;
}

export class SagaBookingEntity {
  // protected constructor
  protected constructor(
    public readonly id: SagaIdEntity,
    public data: SagaBookingData,
  ) {}

  // --- Factory: new saga ---
  public static create(props: CreateSagaProps): SagaBookingEntity {
    const now = new Date().toISOString();
    return new SagaBookingEntity(SagaIdEntity.create(), {
      city: props.city,
      saleId: props.saleId,
      customer: props.customer,
      state: 'CREATED',
      createdAt: now,
      updatedAt: now,
    });
  }

  // --- Factory: reconstruir desde persistencia ---
  public static rehydrate(id: SagaIdEntity| string, data: SagaBookingData): SagaBookingEntity {
    if (typeof id === 'string') {
      const newId = SagaIdEntity.rehydrate(id as string);
      return new SagaBookingEntity(newId,data)
    }
    return new SagaBookingEntity(id, data);

  }

  public computeTotalBooking(): number {
    const totalSeats = this.data.seat?.reduce((sum, seat) => sum + (seat.price ?? 0), 0) ?? 0;
    const totalSnacks = this.data.snacks?.reduce((sum, snack) => sum + (snack.totalPrice ?? 0), 0) ?? 0;
    return totalSeats + totalSnacks;
  }
}

// util:
