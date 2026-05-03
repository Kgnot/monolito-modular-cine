// payment -> sale.payment.confirmed

export interface PaymentMethod {
  id: number;
  code: string;
}

export interface Payment {
  id: string;
  sale_id: string;
  paymentMethod: PaymentMethod;
  amount: number;
}

// payload
export interface PaymentConfirmedPayload {
  customerId: string;
  payment: Payment;
}