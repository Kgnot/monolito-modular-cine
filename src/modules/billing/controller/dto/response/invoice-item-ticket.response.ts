import { ApiProperty } from '@nestjs/swagger';
import { City } from '@database/region';

export class InvoiceItemTicketResponse {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiProperty({ format: 'uuid' })
  invoiceItemId!: string;

  @ApiProperty({ format: 'uuid' })
  ticketId!: string;
}