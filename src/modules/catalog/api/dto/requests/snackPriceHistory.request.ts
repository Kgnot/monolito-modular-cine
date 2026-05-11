export class CreateSnackPriceHistoryDto {
  price: string;
  startDate: Date;
  endDate: Date | null;
  snackId: string;
}
