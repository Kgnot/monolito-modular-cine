// scheduling module
import { City } from '@database/region';

export const SAGA_SCHEDULING_PORT = Symbol('SAGA_SCHEDULING_PORT');

export interface ReserveSeatResult {
  showSeatId: string;
  reservedUntil: Date;
}

export interface ShowResult {
  showSeatId: string;
  showId: string;
  auditoriumId: string;
  format: string;
  title: string;
  language: string;
  duration: string;
}

export interface SchedulingPort {
  reserveSeat(
    showId: string,
    seatId: string,
    customerId: string,
    ttl: number): Promise<ReserveSeatResult>;

  getShowById(showId: string, city: City): Promise<ShowResult>;
}