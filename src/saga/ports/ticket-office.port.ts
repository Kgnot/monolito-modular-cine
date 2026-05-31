import { City } from '@database/region';

export const SAGA_TICKET_OFFICE_PORT = Symbol('SAGA_TICKET_OFFICE_PORT');

export interface TicketResponse {
  id: string;
  sale_id: string;
  show_seat_id: string;
  customer_id: string;
  price_charged: number;
  qr_code: string;
}

export interface TicketOfficePort {
  createTicket(
    sale_id: string,
    show_seat_id: string,
    customer_id: string,
    price_charged: number,
    city: City,
  ): Promise<TicketResponse>;

  cancelTicket(id: string, city: City): Promise<void>;
}
