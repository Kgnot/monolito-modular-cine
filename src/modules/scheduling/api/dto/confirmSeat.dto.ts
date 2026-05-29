export interface ConfirmSeatRequest {
  showId: string;
  seatId: string;
  customerId: string;
}

export interface ConfirmSeatResponse {
  success: boolean;
}

