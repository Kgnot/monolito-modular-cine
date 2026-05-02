export class PaymentDto {
  id?: string;
  saleId!: string;
  methodId!: number;
  statusId!: number;
  amount!: number | null;
  paidAt!: Date | null;
}