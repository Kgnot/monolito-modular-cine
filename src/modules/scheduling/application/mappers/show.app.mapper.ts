import { ScheduleShowRequestDto } from '../dto/scheduleShow.request';
import { Show as DomainShow } from '../../domain/entities/Show';
import { ShowSeat as DomainShowSeat } from '../../domain/entities/ShowSeat';

export const requestToDomain = (dto: ScheduleShowRequestDto): DomainShow => {
  const seats = (dto.seats || []).map(s => new DomainShowSeat(s.id || '', '', s.seatId, 1));
  return new DomainShow('', dto.movieId, Number(dto.formatId), Number(dto.languageId), dto.auditoriumId, new Date(dto.startTime), dto.durationMin, dto.basePrice ?? null, seats);
};
