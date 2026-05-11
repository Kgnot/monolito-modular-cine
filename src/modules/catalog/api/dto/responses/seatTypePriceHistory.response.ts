export class SeatTypePriceHistoryResponseDto {
  id: string;
  price: string;
  startDate: Date;
  endDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
