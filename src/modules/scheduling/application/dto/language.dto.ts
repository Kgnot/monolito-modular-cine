import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateLanguageDto {
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  id: number;

  @IsNotEmpty()
  @IsString()
  code: string;
}

export class UpdateLanguageDto {
  @IsOptional()
  @IsString()
  code?: string;
}

export class LanguageResponseDto {
  id: number;
  code: string;
}
