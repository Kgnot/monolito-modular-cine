export class CreateSeatTypePriceHistoryDto {
  price: string;
  startDate: Date;
  endDate: Date | null;
  seatTypeId: string;
}
