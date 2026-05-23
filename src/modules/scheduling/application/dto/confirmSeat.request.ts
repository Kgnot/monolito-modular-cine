import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class ConfirmSeatRequestDto {
  @IsUUID()
  showId: string;

  @IsNotEmpty()
  @IsString()
  seatLabel: string;

  @IsUUID()
  orderId: string;
}
