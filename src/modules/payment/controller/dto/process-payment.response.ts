export class ProcessPaymentResponse {
  success: boolean;
  paymentId?: string;
  statusId?: number;
  paidAt?: Date;
  error?: string;
}

