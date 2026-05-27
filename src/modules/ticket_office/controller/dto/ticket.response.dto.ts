import { ApiProperty } from '@nestjs/swagger';
import { TicketEntity } from '../../entity/ticket.entity';
import { City } from '@database/region';

export class TicketResponseDto {
  @ApiProperty({
    description: 'Unique ticket identifier',
    format: 'uuid',
    example: 'ticket-id-uuid',
  })
  id!: string;

  @ApiProperty({
    description: 'Associated sale ID',
    format: 'uuid',
    example: 'e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b',
  })
  sale_id!: string;

  @ApiProperty({
    description: 'Show seat ID for the ticket',
    format: 'uuid',
    example: 'ab381c61-7eea-4877-bff1-5c76ef2dcadd',
  })
  show_seat_id!: string;

  @ApiProperty({
    description: 'Customer ID who owns the ticket',
    format: 'uuid',
    example: '11111111-2222-3333-4444-555555555555',
  })
  customer_id!: string;

  @ApiProperty({
    description: 'Price charged for this ticket',
    type: Number,
    example: 18.5,
  })
  price_charged!: number;

  @ApiProperty({
    description: 'QR code data encoded in the ticket',
    type: String,
    example: 'TICKET_QR_CODE_DATA',
  })
  qr_code!: string;

  @ApiProperty({
    description: 'City where the ticket is valid',
    enum: City,
    example: City.BOGOTA,
  })
  city!: City;

  static fromEntity(entity: TicketEntity): TicketResponseDto {
    const response = new TicketResponseDto();
    response.id = entity.id;
    response.sale_id = entity.sale_id;
    response.show_seat_id = entity.show_seat_id;
    response.customer_id = entity.customer_id;
    response.price_charged = entity.price_charged;
    response.qr_code = entity.qr_code;
    response.city = entity.city;
    return response;
  }
}