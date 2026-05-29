import { ApiProperty } from '@nestjs/swagger';
import { City } from '@database/region';

export class SaleResponse {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid' })
  customerId!: string;

  @ApiProperty({ type: String, format: 'date-time' })
  createdAt!: Date;
}