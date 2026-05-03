export type SagaOrderState =
  | 'IDLE'
  | 'SEAT_RESERVED'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'COMPENSATING'
  | 'CANCELLED'
  | 'FAILED';

export interface SagaBookingCustomer {
  customerId: string;
  name: string;
  email: string;
}

export interface SagaBookingShow {
  showId: string;
  title: string; // movie title
  multiplex: string;
  auditorium: string;
  duration: string;
  language: string;
  format: string;
  date: string; // ISO string
}

export interface SagaBookingSeat {
  seatId: string;
  column: number;
  row: string;
  type: string;
  price: number;
}

export interface SagaBookingSnacks {
  snackId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  snackName: string;
}

export interface SagaBookingTicket {
  ticketId: string;
  qrCode: string;
}

export interface SagaBookingPayment {
  paymentId: string;
  paymentMethod: string;
  paymentToken: string;
  amount: number;
}

export interface SagaBookingInvoice {
  invoiceId: string;
  invoiceNumber: number;
}



