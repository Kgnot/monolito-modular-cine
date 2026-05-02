export class InvoiceDto {
  id!: string;
  saleId!: string;
  invoiceNumber!: string;
  issuedAt!: Date | null;
  total!: number | null;
}