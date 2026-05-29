// payment -> sale.payment.confirmed

import { City } from "@database/region";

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

export interface PaymentConfirmedPayload {
  customerId: string;
  payment: Payment;
  city: City;
  invoiceId?: string;
  statusId?: number;
  paidAt?: Date;
}