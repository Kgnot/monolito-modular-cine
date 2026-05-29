import { City } from '@database/region';

export interface SagaCustomer {
  customerId: string;
  name: string;
  email: string;
}

export interface Multiplex {
  multiplexId: string;
  name: string;
}

export interface SagaShow {
  showId: string;
  title: string; // movie title
  multiplex: Multiplex;
  auditorium: string;
  duration: string;
  language: string;
  format: string;
  date: string; // ISO string
}

export interface SagaSeat {
  seatId: string;
  column: number;
  row: string;
  type: string;
  price: number;
}

export interface SagaSnack {
  snackId: string;
  inventoryId: string;
  snackName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface BookingCommand {
  city: City,
  sagaCustomer: SagaCustomer,
  sagaShow: SagaShow,
  sagaSeats: SagaSeat[],
  sagaSnacks?: SagaSnack[],
}