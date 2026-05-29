import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateShowSeatStatusDto {
  @ApiProperty({ description: 'Seat status identifier', example: 1 })
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  id: number;

  @ApiProperty({ description: 'Seat status code', example: 'HELD' })
  @IsNotEmpty()
  @IsString()
  code: string;
}

export class UpdateShowSeatStatusDto {
  @ApiPropertyOptional({ description: 'Seat status code', example: 'AVAILABLE' })
  @IsOptional()
  code?: string;
}

export class ShowSeatStatusResponseDto {
  @ApiProperty({ description: 'Seat status identifier', example: 1 })
  id: number;
  @ApiProperty({ description: 'Seat status code', example: 'AVAILABLE' })
  code: string;
}
