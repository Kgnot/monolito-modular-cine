import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ShowSeatResponseDto {
  @ApiProperty({ description: 'Show seat UUID' })
  id: string;

  @ApiProperty({ description: 'Show UUID' })
  showId: string;

  @ApiProperty({ description: 'Seat UUID' })
  seatId: string;

  @ApiProperty({ description: 'Seat status id' })
  statusId: number;

  @ApiPropertyOptional({ description: 'Hold expiration time in ISO format', nullable: true })
  reservedUntil: string | null;

  @ApiPropertyOptional({ description: 'Customer UUID who holds the seat', nullable: true })
  customerId: string | null;
}
