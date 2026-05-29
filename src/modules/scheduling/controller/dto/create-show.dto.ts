import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, IsOptional, IsISO8601, IsUUID } from 'class-validator';

export class CreateShowDto {
  @ApiProperty({ description: 'Movie UUID' })
  @IsNotEmpty()
  @IsUUID()
  movieId: string;

  @ApiProperty({ description: 'Format id' })
  @IsNotEmpty()
  @IsNumber()
  formatId: number;

  @ApiProperty({ description: 'Language id' })
  @IsNotEmpty()
  @IsNumber()
  languageId: number;

  @ApiProperty({ description: 'Auditorium UUID' })
  @IsNotEmpty()
  @IsUUID()
  auditoriumId: string;

  @ApiProperty({ description: 'Show start time in ISO format', example: '2024-12-20T18:00:00Z' })
  @IsNotEmpty()
  @IsISO8601()
  startTime: string;

  @ApiProperty({ description: 'Show duration in minutes', example: 120 })
  @IsNotEmpty()
  @IsNumber()
  durationMin: number;

  @ApiProperty({ description: 'Base price', example: '15.50', required: false })
  @IsOptional()
  @IsString()
  basePrice?: string;
}

export class UpdateShowDto {
  @ApiProperty({ description: 'Format id', required: false })
  @IsOptional()
  @IsNumber()
  formatId?: number;

  @ApiProperty({ description: 'Language id', required: false })
  @IsOptional()
  @IsNumber()
  languageId?: number;

  @ApiProperty({ description: 'Show start time in ISO format', required: false })
  @IsOptional()
  @IsISO8601()
  startTime?: string;

  @ApiProperty({ description: 'Show duration in minutes', required: false })
  @IsOptional()
  @IsNumber()
  durationMin?: number;

  @ApiProperty({ description: 'Base price', required: false })
  @IsOptional()
  @IsString()
  basePrice?: string;
}
