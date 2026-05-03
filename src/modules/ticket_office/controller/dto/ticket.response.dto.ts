import { TicketEntity } from '../../entity/ticket.entity';

export class TicketResponseDto {
  id!: string;
  sale_id!: string;
  show_seat_id!: string;
  customer_id!: string;
  price_charged!: number;
  qr_code!: string;

  static fromEntity(entity: TicketEntity): TicketResponseDto {
    const response = new TicketResponseDto();
    response.id = entity.id;
    response.sale_id = entity.sale_id;
    response.show_seat_id = entity.show_seat_id;
    response.customer_id = entity.customer_id;
    response.price_charged = entity.price_charged;
    response.qr_code = entity.qr_code;
    return response;
  }
}