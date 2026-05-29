import { ArrayMinSize, IsArray, IsDateString, IsInt, IsNotEmpty, IsOptional, IsUUID, Matches, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

class SeatDto {
  @ApiPropertyOptional({ description: 'Optional seat id if already known', example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' })
  @IsOptional()
  @IsUUID()
  id?: string;

  @ApiProperty({ description: 'Seat UUID', example: 'b6a1b8d2-3c4e-4f5a-9c8d-1234567890ab' })
  @IsNotEmpty()
  @IsUUID()
  seatId: string;
}

export class ScheduleShowRequestDto {
  @ApiProperty({ description: 'Movie UUID', example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' })
  @IsUUID()
  movieId: string;

  @ApiProperty({ description: 'Format identifier', example: 1 })
  @IsInt()
  @Min(1)
  @Type(() => Number)
  formatId: number;

  @ApiProperty({ description: 'Language identifier', example: 1 })
  @IsInt()
  @Min(1)
  @Type(() => Number)
  languageId: number;

  @ApiProperty({ description: 'Auditorium UUID', example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' })
  @IsUUID()
  auditoriumId: string;

  @ApiProperty({ description: 'Show start time in ISO format', example: '2026-05-28T20:00:00.000Z' })
  @IsDateString()
  startTime: string; // ISO

  @ApiProperty({ description: 'Show duration in minutes', example: 120 })
  @IsInt()
  @Min(1)
  @Type(() => Number)
  durationMin: number;

  @ApiPropertyOptional({ description: 'Base price as decimal string', example: '25000.00' })
  @IsOptional()
  @Matches(/^\d+(\.\d{1,2})?$/)
  basePrice?: string | null;

  @ApiProperty({ description: 'Seat list for the show', type: [SeatDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => SeatDto)
  seats: SeatDto[];
}
