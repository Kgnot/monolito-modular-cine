// payment -> sale.payment.confirmed
// For the payment, only the customer ID and billing information are known
export interface PaymentConfirmedPayload {
  customerId: string;
  paymentMethod: string;
  paymentToken: string;
  amount: number;
}
// payment -> sale.payment.failed
export interface PaymentFailedPayload {
  customerId: string;
  reason: string;
}