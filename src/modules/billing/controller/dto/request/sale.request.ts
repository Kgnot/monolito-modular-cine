import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { City } from '@database/region';

export class SaleRequest {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiPropertyOptional({ format: 'uuid' })
  id?: string;

  @ApiProperty({ format: 'uuid' })
  customerId!: string;

  @ApiPropertyOptional({ type: String, format: 'date-time' })
  createdAt?: Date;
}