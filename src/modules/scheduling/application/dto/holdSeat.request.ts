import { IsInt, IsNotEmpty, IsOptional, IsUUID, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class HoldSeatRequestDto {
  @ApiProperty({ description: 'Show UUID', example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' })
  @IsUUID()
  showId: string;

  @ApiProperty({ description: 'Seat UUID', example: 'b6a1b8d2-3c4e-4f5a-9c8d-1234567890ab' })
  @IsNotEmpty()
  @IsUUID()
  seatId: string;

  @ApiProperty({ description: 'Customer UUID', example: '8f3a8d1d-f8df-4f0d-bdc0-8a2d0c78d0a1' })
  @IsUUID()
  customerId: string;

  @ApiPropertyOptional({ description: 'Hold TTL in seconds', example: 300 })
  @IsOptional()
  @IsInt()
  @Min(1)
  holdTtlSeconds?: number;
}
