import { Show as DomainShow } from '../../domain/entities/Show';
import { ShowResponseDto } from '../dto/show.dto';

export const toShowResponse = (show: DomainShow): ShowResponseDto => ({
  id: show.id,
  movieId: show.movieId,
  formatId: show.formatId,
  languageId: show.languageId,
  auditoriumId: show.auditoriumId,
  startTime: show.startTime ? show.startTime.toISOString() : null,
  durationMin: show.durationMin,
  basePrice: show.basePrice,
});