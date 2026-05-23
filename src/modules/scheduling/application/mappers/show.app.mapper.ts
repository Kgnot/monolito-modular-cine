import { ScheduleShowRequestDto } from '../dto/scheduleShow.request';
import { Show as DomainShow } from '../../domain/entities/Show';
import { ShowSeat as DomainShowSeat } from '../../domain/entities/ShowSeat';

export const requestToDomain = (dto: ScheduleShowRequestDto): DomainShow => {
  const seats = (dto.seats || []).map(s => new DomainShowSeat(s.id, '', s.seatLabel, '', s.price || null));
  return new DomainShow('', dto.movieId, dto.formatId, dto.languageId, dto.auditoriumId, dto.auditoriumName || null, new Date(dto.startTime), new Date(dto.endTime), seats);
};
