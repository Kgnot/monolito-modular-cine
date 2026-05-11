export class CreateSnackPriceHistoryDto {
  snackId: string;
  price: string;
  startDate: Date;
  endDate?: Date | null;
}

export class SnackPriceHistoryResponseDto {
  id: string;
  price: string;
  startDate: Date;
  endDate: Date | null;
  snackId: string;
  createdAt: Date;
  updatedAt: Date;
}
