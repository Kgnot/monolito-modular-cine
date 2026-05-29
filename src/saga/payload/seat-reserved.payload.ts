// scheduling -> sale.seat.reserved
import { City } from '@database/region';

export interface CustomerReservedPayload {
  customerId: string;
  name: string;
  email: string;
}

// All payloads can receive user's data:
export interface SeatReservedPayload {
  city: City;
  customer: CustomerReservedPayload;
  showId: string;
  seatId: string[];
  showSeatId: string;
  reservedUntil: string; // ISO string
}