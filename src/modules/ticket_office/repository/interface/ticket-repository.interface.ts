import { TicketEntity } from '../../entity/ticket.entity';

export interface CreateTicketData {
  sale_id: string;
  show_seat_id: string;
  customer_id: string;
  price_charged: number;
  qr_code: string;
}

export interface TicketRepository {
  create(ticket: CreateTicketData): Promise<TicketEntity>;
  findAll(): Promise<TicketEntity[]>;
  findById(id: string): Promise<TicketEntity | null>;
}