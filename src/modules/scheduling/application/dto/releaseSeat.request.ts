import { IsUUID } from 'class-validator';

export class ReleaseSeatRequestDto {
  @IsUUID()
  showId: string;

  @IsUUID()
  seatId: string;
}
