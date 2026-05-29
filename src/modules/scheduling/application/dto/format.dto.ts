import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateFormatDto {
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  id: number;

  @IsNotEmpty()
  @IsString()
  code: string;
}

export class UpdateFormatDto {
  @IsOptional()
  @IsString()
  code?: string;
}

export class FormatResponseDto {
  id: number;
  code: string;
}
