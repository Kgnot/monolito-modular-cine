import { Show as OrmShow } from '../../entity/show.entity';
import { Show as DomainShow } from '../../../domain/entities/Show';

export const toDomain = (orm: OrmShow): DomainShow => {
  const seats = (orm.seats || []).map(s => ({
    id: s.id,
    showId: s.showId,
    seatLabel: s.seatLabel,
    statusId: s.statusId,
    price: s.price,
    orderId: s.orderId,
    holdUntil: s.holdUntil,
  } as any));
  return new DomainShow(orm.id, orm.movieId, orm.formatId, orm.languageId, orm.auditoriumId, orm.auditoriumName, orm.startTime, orm.endTime, seats as any);
};

export const toOrm = (domain: DomainShow): Partial<OrmShow> => ({
  id: domain.id,
  movieId: domain.movieId,
  formatId: domain.formatId,
  languageId: domain.languageId,
  auditoriumId: domain.auditoriumId,
  auditoriumName: domain.auditoriumName,
  startTime: domain.startTime,
  endTime: domain.endTime,
});
