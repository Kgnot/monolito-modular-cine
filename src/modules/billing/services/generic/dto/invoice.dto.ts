export class InvoiceDto {
  id?: string;
  saleId!: string;
  invoiceNumber?: number;
  issuedAt?: Date | null;
  total!: number | null;
}