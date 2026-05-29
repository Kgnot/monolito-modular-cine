import { ShowSeat } from '../../domain/entities/ShowSeat';
import { ShowSeatResponseDto } from '../dto/showSeat.dto';

export const toShowSeatResponse = (seat: ShowSeat): ShowSeatResponseDto => ({
  id: seat.id,
  showId: seat.showId,
  seatId: seat.seatId,
  statusId: seat.statusId,
  reservedUntil: seat.reservedUntil ? seat.reservedUntil.toISOString() : null,
  customerId: seat.customerId,
});
