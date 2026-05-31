export const SAGA_SCHEDULING_PORT = Symbol('SAGA_SCHEDULING_PORT');

export interface ScheduleShowResponseDto {
  id: string;
  movieId: string;
  auditoriumId: string;
  startTime: string;
  durationMin: number;
  basePrice: string | null;
}

export interface ReleaseSeatRequestDto {
  showId: string;
  seatId: string;
}

export interface SeatDto {
  id?: string;
  seatId: string;
}
export interface HoldSeatResponseDto {
  seatId: string;
  showId: string;
  customerId: string;
  saleId: string | null;
  reservedUntil: string | null;
}

export interface ScheduleShowRequestDto {
  movieId: string;
  formatId: number;
  languageId: number;
  auditoriumId: string;
  startTime: string; // ISO
  durationMin: number;
  basePrice?: string | null;
  seats: SeatDto[];
}
export interface HoldSeatRequestDto {
  showId: string;
  seatId: string;
  customerId: string;
  saleId?: string;
  holdTtlSeconds?: number;
}

export interface ConfirmSeatRequestDto {
  showId: string;
  seatId: string;
  customerId: string;
}

export interface SchedulingPort {
  scheduleShow(
    city: string,
    dto: ScheduleShowRequestDto,
  ): Promise<ScheduleShowResponseDto>;
  holdSeat(city: string, dto: HoldSeatRequestDto): Promise<HoldSeatResponseDto>;
  confirmSeat(
    city: string,
    dto: ConfirmSeatRequestDto,
  ): Promise<{ success: boolean }>;
  releaseSeat(
    city: string,
    dto: ReleaseSeatRequestDto,
  ): Promise<{ success: boolean }>; // ← necesario
}
