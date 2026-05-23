import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateLanguageDto {
  @IsNumber()
  @Min(1)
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
