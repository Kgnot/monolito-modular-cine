import { ApiProperty } from '@nestjs/swagger';
import { City } from '@database/region';

export class PaymentRequest {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiProperty({ format: 'uuid' })
  saleId!: string;

  @ApiProperty({ type: Number })
  methodId!: number;

  @ApiProperty({ type: Number })
  statusId!: number;

  @ApiProperty({ type: Number, nullable: true })
  amount!: number | null;

  @ApiProperty({ type: String, format: 'date-time', nullable: true })
  paidAt!: Date | null;
}