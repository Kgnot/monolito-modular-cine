import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID, IsNumber, IsOptional, IsISO8601 } from 'class-validator';

export class CreateShowSeatDto {
  @ApiProperty({ description: 'Show UUID' })
  @IsNotEmpty()
  @IsUUID()
  showId: string;

  @ApiProperty({ description: 'Seat UUID' })
  @IsNotEmpty()
  @IsUUID()
  seatId: string;

  @ApiProperty({ description: 'Seat status id', example: 1 })
  @IsNotEmpty()
  @IsNumber()
  statusId: number;

  @ApiProperty({ description: 'Hold expiration time in ISO format', required: false })
  @IsOptional()
  @IsISO8601()
  reservedUntil?: string;

  @ApiProperty({ description: 'Customer UUID who holds the seat', required: false })
  @IsOptional()
  @IsUUID()
  customerId?: string;
}

export class UpdateShowSeatDto {
  @ApiProperty({ description: 'Seat status id', required: false })
  @IsOptional()
  @IsNumber()
  statusId?: number;

  @ApiProperty({ description: 'Hold expiration time in ISO format', required: false })
  @IsOptional()
  @IsISO8601()
  reservedUntil?: string;

  @ApiProperty({ description: 'Customer UUID who holds the seat', required: false })
  @IsOptional()
  @IsUUID()
  customerId?: string;
}
