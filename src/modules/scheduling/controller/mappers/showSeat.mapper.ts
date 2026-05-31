import { ShowSeatResponseDto } from '../dto/showSeat.dto';
import { ShowSeat } from '@modules/scheduling/persistence/entity';

export const toShowSeatResponse = (seat: ShowSeat): ShowSeatResponseDto => ({
  id: seat.id,
  showId: seat.showId,
  seatId: seat.seatId,
  statusId: seat.statusId,
  reservedUntil: seat.reservation?.reservedUntil
    ? seat.reservation.reservedUntil.toISOString()
    : null,
  customerId: seat.reservation?.customerId ?? null,
});
