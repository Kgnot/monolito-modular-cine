import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { City } from '@database/region';

export class InvoiceItemSnackResponse {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiProperty({ format: 'uuid' })
  invoiceItemId!: string;

  @ApiProperty({ format: 'uuid' })
  snackOrderId!: string;

  @ApiPropertyOptional({ maxLength: 150, nullable: true })
  snackName!: string | null;
}