import { IsUUID } from 'class-validator';

export class ConfirmSeatRequestDto {
  @IsUUID()
  showId: string;

  @IsUUID()
  seatId: string;

  @IsUUID()
  customerId: string;
}
