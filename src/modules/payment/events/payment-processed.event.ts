import { DomainEvent } from '@shared/domain/domain.event';
import { City } from '@database/region';
import type { PaymentMethod } from '../service/payment-methods';

export interface Payment {
  id: string;
  sale_id: string;
  paymentMethod: PaymentMethod;
  amount: number;
}

export interface PaymentConfirmedPayload {
  customerId: string;
  payment: Payment;
  city: City;
  invoiceId?: string;
  statusId?: number;
  paidAt?: Date;
}

export type PaymentProcessedPayload = PaymentConfirmedPayload;

export class PaymentProcessedEvent implements DomainEvent<PaymentProcessedPayload> {
  eventId: string;
  occurredOn: Date;
  payload: PaymentProcessedPayload;
  eventType: string = "sale.payment.confirmed.*";
  isExternal: boolean = true;

  constructor(payload: PaymentProcessedPayload) {
    this.eventId = crypto.randomUUID();
    this.occurredOn = new Date();
    this.payload = payload;
  }
}

