import { ApiProperty } from '@nestjs/swagger';
import { City } from '@database/region';

export class PaymentStatusResponse {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiProperty({ type: Number })
  id!: number;

  @ApiProperty({ maxLength: 20 })
  code!: string;
}