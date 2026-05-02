import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { City } from '@database/region';

export class InvoiceRequest {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiPropertyOptional({ format: 'uuid' })
  id?: string;

  @ApiProperty({ format: 'uuid' })
  saleId!: string;

  @ApiProperty({ maxLength: 50 })
  invoiceNumber!: string;

  @ApiPropertyOptional({ type: String, format: 'date-time', nullable: true })
  issuedAt?: Date | null;

  @ApiPropertyOptional({ type: Number, nullable: true })
  total?: number | null;
}