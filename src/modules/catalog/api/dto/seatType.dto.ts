export class CreateSeatTypeDto {
  name: string;
  price: string;
}

export class SeatTypeResponseDto {
  id: string;
  name: string;
  price: string;
  createdAt: Date;
  updatedAt: Date;
}
