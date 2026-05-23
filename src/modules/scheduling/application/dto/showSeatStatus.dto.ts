import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateShowSeatStatusDto {
  @IsNumber()
  @Min(1)
  id: number;

  @IsNotEmpty()
  @IsString()
  code: string;
}

export class UpdateShowSeatStatusDto {
  @IsOptional()
  code?: string;
}

export class ShowSeatStatusResponseDto {
  id: number;
  code: string;
}
