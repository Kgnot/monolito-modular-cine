import { City } from '@database/region';

export interface InvoiceItem {
  typeId: number,
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  ticketId?: string;
  snackOrderId?: string;
  snackName?: string;
}

export interface PaymentPort {
  methodId: number;
  statusId: number;
  amount: number | null;
}

export interface InvoiceResponse {
  id: string;
  invoiceNumber: number;
  total: number;
}

export interface BillingPort {
  createInvoiceWithPayment(
    city: City,
    customerId: string,
    totalInvoice: number,
    items: InvoiceItem[],
    payment: PaymentPort,
  ): Promise<InvoiceResponse>;
}