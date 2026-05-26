import { DomainEvent } from '@shared/domain/domain.event';

export interface PaymentProcessedPayload {
  paymentId: string;
  saleId: string;
  invoiceId: string;
  amount: number;
  methodId: number;
  statusId: number;
  paidAt: Date;
}

export class PaymentProcessedEvent implements DomainEvent<PaymentProcessedPayload> {
  eventId: string;
  occurredOn: Date;
  payload: PaymentProcessedPayload;
  eventType: string = "payment.processed.*";
  isExternal: boolean = true;

  constructor(payload: PaymentProcessedPayload) {
    this.eventId = crypto.randomUUID();
    this.occurredOn = new Date();
    this.payload = payload;
  }
}

