export interface ScheduleShowSeat {
  id?: string; // optional seat UUID
  seatId: string; // seat UUID
}

export interface ScheduleShowRequest {
  movieId: string; // movie UUID
  formatId: number;
  languageId: number;
  auditoriumId: string; // auditorium UUID
  startTime: string; // ISO timestamp
  durationMin: number;
  basePrice?: string | null; // decimal as string
  seats: ScheduleShowSeat[];
}

export interface ScheduleShowResponse {
  id: string;
  movieId: string;
  auditoriumId: string;
  startTime: string; // ISO
  durationMin: number;
  basePrice: string | null;
}

