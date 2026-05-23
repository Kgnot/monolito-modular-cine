import { IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Min } from 'class-validator';

export class HoldSeatRequestDto {
  @IsUUID()
  showId: string;

  @IsNotEmpty()
  @IsString()
  seatLabel: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  holdTtlSeconds?: number;
}
