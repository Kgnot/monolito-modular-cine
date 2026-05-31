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

  /**
   * Cancela un ticket por su id en una ciudad dada.
   * Devuelve void si la operación fue exitosa, o lanza un error en caso contrario.
   */
  cancelTicket(id: string, city: City): Promise<void>;

  findTicketById(id: string): Promise<TicketResponse>;

  findAllTickets(): Promise<TicketResponse[]>;
}
