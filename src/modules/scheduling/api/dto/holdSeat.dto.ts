export interface HoldSeatRequest {
  showId: string; // show UUID
  seatId: string; // seat UUID
  customerId: string; // customer UUID
  saleId?: string; // sale UUID
  ttlSeconds?: number; // optional TTL in seconds
}

export interface HoldSeatResponse {
  seatId: string;
  showId: string;
  customerId: string;
  saleId: string | null;
  reservedUntil: string | null; // ISO or null
}

