import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { City } from '@database/region';

export class PaymentResponse {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid' })
  saleId!: string;

  @ApiProperty({ type: Number })
  methodId!: number;

  @ApiProperty({ type: Number })
  statusId!: number;

  @ApiPropertyOptional({ type: Number, nullable: true })
  amount!: number | null;

  @ApiPropertyOptional({ type: String, format: 'date-time', nullable: true })
  paidAt!: Date | null;
}