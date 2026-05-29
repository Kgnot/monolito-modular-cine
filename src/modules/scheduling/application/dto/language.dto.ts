import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateLanguageDto {
  @ApiProperty({ description: 'Language identifier', example: 1 })
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  id: number;

  @ApiProperty({ description: 'Language code', example: 'ES' })
  @IsNotEmpty()
  @IsString()
  code: string;
}

export class UpdateLanguageDto {
  @ApiPropertyOptional({ description: 'Language code', example: 'EN' })
  @IsOptional()
  @IsString()
  code?: string;
}

export class LanguageResponseDto {
  @ApiProperty({ description: 'Language identifier', example: 1 })
  id: number;
  @ApiProperty({ description: 'Language code', example: 'ES' })
  code: string;
}
