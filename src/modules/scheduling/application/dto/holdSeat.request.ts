import { IsInt, IsNotEmpty, IsOptional, IsUUID, Min } from 'class-validator';

export class HoldSeatRequestDto {
  @IsUUID()
  showId: string;

  @IsNotEmpty()
  @IsUUID()
  seatId: string;

  @IsUUID()
  customerId: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  holdTtlSeconds?: number;
}
