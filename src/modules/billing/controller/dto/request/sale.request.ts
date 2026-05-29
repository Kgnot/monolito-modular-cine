import { ApiProperty } from '@nestjs/swagger';
import { City } from '@database/region';

export class SaleRequest {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiProperty({ format: 'uuid' })
  customerId!: string;
}