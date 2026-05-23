import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateFormatDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  code?: string | null;
}

export class UpdateFormatDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  code?: string | null;
}

export class FormatResponseDto {
  id: string;
  name: string;
  code: string | null;
}
