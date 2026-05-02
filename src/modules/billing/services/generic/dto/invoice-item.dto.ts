export class InvoiceItemDto {
  id!: string;
  invoiceId!: string;
  typeId!: number;
  quantity!: number | null;
  unitPrice!: number | null;
  totalPrice!: number | null;
}