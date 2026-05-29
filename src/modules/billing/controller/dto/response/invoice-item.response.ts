import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { City } from '@database/region';

export class InvoiceItemResponse {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid' })
  invoiceId!: string;

  @ApiProperty({ type: Number })
  typeId!: number;

  @ApiPropertyOptional({ type: Number, nullable: true })
  quantity!: number | null;

  @ApiPropertyOptional({ type: Number, nullable: true })
  unitPrice!: number | null;

  @ApiPropertyOptional({ type: Number, nullable: true })
  totalPrice!: number | null;
}