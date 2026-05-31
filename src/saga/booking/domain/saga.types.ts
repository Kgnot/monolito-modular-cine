export type SagaOrderState =
  | 'IDLE'
  | 'CREATED'
  | 'SEAT_RESERVED'
  | 'PROCESSING'
  | 'SNACK_ORDER_CREATED'
  | 'TICKET_CREATED'
  | 'INVOICE_CREATED'
  | 'COMPLETED'
  | 'COMPLETED_WITHOUT_EVENT'
  | 'COMPENSATING'
  | 'CANCELLED'
  | 'FAILED';

export interface SagaBookingCustomer {
  customerId: string;
  name: string;
  email: string;
  phone?: string;
}

export interface Multiplex {
  multiplexId: string;
  name: string;
}

export interface SagaBookingShow {
  showId: string;
  title: string; // movie title
  multiplex: Multiplex;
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
  snackOrderId?: string;
  snackId: string;
  inventoryId: string;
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



