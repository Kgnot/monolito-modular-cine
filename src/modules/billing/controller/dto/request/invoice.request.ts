import { ApiProperty } from '@nestjs/swagger';
import { City } from '@database/region';

export class InvoiceRequest {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiProperty({ format: 'uuid' })
  saleId!: string;

  @ApiProperty({ maxLength: 50 })
  invoiceNumber!: string;

  @ApiProperty({ type: Number, nullable: true })
  total!: number | null;
}