import { City } from '@database/region';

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
    qr_code: string,
    city: City,
  ): Promise<TicketResponse>;

  cancelTicket(id: string, city: City): Promise<void>;

  findTicketById(id: string, city: City): Promise<TicketResponse>;

  findAllTickets(city: City): Promise<TicketResponse[]>;
}