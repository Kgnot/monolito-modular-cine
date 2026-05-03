export class CreateTicketRequestDto {
  sale_id!: string;
  show_seat_id!: string;
  customer_id!: string;
  price_charged!: number;
  qr_code!: string;
}