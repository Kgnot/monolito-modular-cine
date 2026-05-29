import { PaymentConfirmedPayload } from '@/saga/payload/payment-confirmed.payload';
import { City } from '@database/region';
import {
  SagaBookingCustomer,
  SagaBookingSnacks,
} from '@/saga/booking/entity/saga.types';

export interface BookingContext {
  city: City;
  customerId: string;
  customer?: SagaBookingCustomer;
  saleId?: string;
  sagaId?: string;
  payment?: PaymentConfirmedPayload['payment'];
  show?: { showId: string; multiplex: { multiplexId: string; name: string }; title: string; date: string };
  seats?: { seatId: string; price: number }[];
  snacks?: SagaBookingSnacks[];
  invoice?: { invoiceId: string; invoiceNumber: string };
  ticket?: { ticketId: string; qrCode: string };
}