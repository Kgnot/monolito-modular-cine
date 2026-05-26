import { ProcessPaymentServiceInput, ProcessPaymentServiceOutput } from "../service/payment.service.interface";

export interface RefundPaymentInput {
  paymentId: string;
  amount?: number; // Si no se envía, es reembolso total
}

export interface RefundPaymentOutput {
  refundId: string;
  originalPaymentId: string;
  amount: number;
  refundedAt: Date;
}

export interface PaymentApi {
  processPayment(input: ProcessPaymentServiceInput): Promise<ProcessPaymentServiceOutput>;
  refundPayment(input: RefundPaymentInput): Promise<RefundPaymentOutput>;
}

