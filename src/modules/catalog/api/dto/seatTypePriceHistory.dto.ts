export class CreateSeatTypePriceHistoryDto {
  seatTypeId: string;
  price: string;
  startDate: Date;
  endDate?: Date | null;
}

export class SeatTypePriceHistoryResponseDto {
  id: string;
  price: string;
  startDate: Date;
  endDate: Date | null;
  seatTypeId: string;
  createdAt: Date;
  updatedAt: Date;
}
