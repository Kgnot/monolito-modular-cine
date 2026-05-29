export interface HoldSeatRequest {
  showId: string; // show UUID
  seatId: string; // seat UUID
  customerId: string; // customer UUID
  ttlSeconds?: number; // optional TTL in seconds
}

export interface HoldSeatResponse {
  seatId: string;
  showId: string;
  customerId: string;
  reservedUntil: string | null; // ISO or null
}

