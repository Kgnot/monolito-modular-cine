// scheduleShow
export interface ScheduleShowCommand {
  city: string;
  movieId: string;
  formatId: number;
  languageId: number;
  auditoriumId: string;
  startTime: Date;
  durationMin: number;
  basePrice?: string | null;
  seats: { id?: string; seatId: string }[];
}

// holdSeat — no cambia mucho, ya era plano
export interface HoldSeatCommand {
  city: string;
  showId: string;
  seatId: string;
  customerId: string;
  ttlSeconds?: number;
}

// confirmSeat
export interface ConfirmSeatCommand {
  city: string;
  showId: string;
  seatId: string;
  customerId: string;
}

// releaseSeat
export interface ReleaseSeatCommand {
  city: string;
  showId: string;
  seatId: string;
}