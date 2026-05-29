import { ApiProperty } from '@nestjs/swagger';
import { City } from '@database/region';

export class PaymentMethodRequest {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiProperty({ type: Number })
  id!: number;

  @ApiProperty({ maxLength: 30 })
  code!: string;
}