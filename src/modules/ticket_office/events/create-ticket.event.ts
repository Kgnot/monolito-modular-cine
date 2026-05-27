import { DomainEvent } from '@shared/domain/domain.event';
import { City } from '@database/region';

export interface CreateTicketEventPayload {
  sale_id: string;
  show_seat_id: string;
  customer_id: string;
  qr_code: string;
  city: City;
}

export type CreateTicket = DomainEvent<CreateTicketEventPayload>;