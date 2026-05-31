import { DomainEvent } from '@shared/domain/domain.event';

export interface InvoiceCreatedTicketPayload {
  ticketId: string;
}

export interface InvoiceCreatedSnackPayload {
  snackOrderId: string;
  snackName?: string | null;
}

export interface InvoiceCreatedPayload {
  customer_id: string;
  tickets: InvoiceCreatedTicketPayload[];
  snacks: InvoiceCreatedSnackPayload[];
}

export class InvoiceCreatedEvent implements DomainEvent<InvoiceCreatedPayload> {
  eventId: string;
  occurredOn: Date;
  payload: InvoiceCreatedPayload;
  eventType: string = 'invoice.created';
  isExternal: boolean = true;

  constructor(payload: InvoiceCreatedPayload) {
	this.eventId = crypto.randomUUID();
	this.occurredOn = new Date();
	this.payload = payload;
  }
}