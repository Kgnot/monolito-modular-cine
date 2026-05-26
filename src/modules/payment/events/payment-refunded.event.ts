import { DomainEvent } from "../../../shared/domain/domain.event";

export interface PaymentRefundedPayload {
  refundId: string;
  originalPaymentId: string;
  amount: number;
  refundedAt: Date;
}

export class PaymentRefundedEvent implements DomainEvent<PaymentRefundedPayload> {
  eventId: string;
  occurredOn: Date;
  payload: PaymentRefundedPayload;
  eventType: string = "payment.refunded.*";
  isExternal: boolean = true;

  constructor(payload: PaymentRefundedPayload) {
    this.eventId = crypto.randomUUID();
    this.occurredOn = new Date();
    this.payload = payload;
  }
}

