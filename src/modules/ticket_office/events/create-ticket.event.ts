import { DomainEvent } from '@shared/domain/domain.event';

export interface CreateTicketEventPayload {
  sale_id: string;
  show_seat_id: string;
  customer_id: string;
  qr_code: string;
}

export type CreateTicket = DomainEvent<CreateTicketEventPayload>;