import { Show as OrmShow } from '../../../persistence/entity/show.entity';
import { Show as DomainShow } from '../../../domain/entities/Show';

export const toDomain = (orm: OrmShow): DomainShow => {
  const seats = (orm.seats || []).map(s => ({
    id: s.id,
    showId: s.showId,
    seatId: s.seatId,
    statusId: s.statusId,
    reservedUntil: s.reservedUntil,
    customerId: s.customerId,
  } as any));
  return new DomainShow(orm.id, orm.movieId, orm.formatId, orm.languageId, orm.auditoriumId, orm.startTime, orm.durationMin, orm.basePrice, seats as any);
};

export const toOrm = (domain: DomainShow): Partial<OrmShow> => ({
  id: domain.id,
  movieId: domain.movieId,
  formatId: domain.formatId,
  languageId: domain.languageId,
  auditoriumId: domain.auditoriumId,
  startTime: domain.startTime ?? undefined,
  durationMin: domain.durationMin,
  basePrice: domain.basePrice,
});
