import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateFormatDto {
  @ApiProperty({ description: 'Format identifier', example: 1 })
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  id: number;

  @ApiProperty({ description: 'Format code', example: '2D' })
  @IsNotEmpty()
  @IsString()
  code: string;
}

export class UpdateFormatDto {
  @ApiPropertyOptional({ description: 'Format code', example: 'IMAX' })
  @IsOptional()
  @IsString()
  code?: string;
}

export class FormatResponseDto {
  @ApiProperty({ description: 'Format identifier', example: 1 })
  id: number;
  @ApiProperty({ description: 'Format code', example: '2D' })
  code: string;
}
