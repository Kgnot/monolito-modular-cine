import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateShowSeatStatusDto {
  @IsNotEmpty()
  @IsString()
  code: string;

  @IsOptional()
  @IsString()
  description?: string | null;
}

export class UpdateShowSeatStatusDto {
  @IsOptional()
  @IsString()
  code?: string;

  @IsOptional()
  @IsString()
  description?: string | null;
}

export class ShowSeatStatusResponseDto {
  id: string;
  code: string;
  description: string | null;
}
