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
  ): Promise<TicketResponse>;

  findTicketById(id: string): Promise<TicketResponse>;

  findAllTickets(): Promise<TicketResponse[]>;
}
