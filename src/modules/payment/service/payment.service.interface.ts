import { City } from "@database/region";

export interface ProcessPaymentServiceInput {
  customerId: string;
  saleId: string;
  invoiceId: string;
  amount: number;
  methodId: number;
  city: City;
  token?: string;
}

export interface ProcessPaymentServiceOutput {
  paymentId: string;
  statusId: number;
  paidAt: Date;
}

export interface RefundServiceInput {
  paymentId: string;
  amount?: number;
}

export interface RefundServiceOutput {
  refundId: string;
  originalPaymentId: string;
  amount: number;
  refundedAt: Date;
}

export interface PaymentService {
  processPayment(input: ProcessPaymentServiceInput): Promise<ProcessPaymentServiceOutput>;
  refundPayment(input: RefundServiceInput): Promise<RefundServiceOutput>;
}

