import { ShowRepository } from '../../../../domain/repositories/ShowRepository';
import { Show as DomainShow } from '../../../../domain/entities/Show';
import { GeoDatasourceService } from '../../../../../../src/database/geo-datasource.service';
import { City } from '../../../../../../src/database/region';
import { Show } from '../../../entity/show.entity';
import { ShowSeat } from '../../../entity/showSeat.entity';
import { Repository } from 'typeorm';

export class TypeOrmShowRepository implements ShowRepository {
  constructor(private readonly geoDatasource: GeoDatasourceService) {}

  private repo(city: City): Repository<Show> {
    return this.geoDatasource.getRepository(Show, city as City);
  }

  async save(domain: DomainShow, city: string): Promise<void> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    // map domain to orm
    const orm = repo.create({
      id: domain.id,
      movieId: domain.movieId,
      formatId: domain.formatId,
      languageId: domain.languageId,
      auditoriumId: domain.auditoriumId,
      auditoriumName: domain.auditoriumName,
      startTime: domain.startTime,
      endTime: domain.endTime,
    } as any);
    await repo.save(orm);

    // seats: upsert individual seats
    if (domain.seats && domain.seats.length) {
      const seatRepo = this.geoDatasource.getRepository(ShowSeat, dsCity);
      for (const s of domain.seats) {
        const seatOrm = seatRepo.create({
          id: s.id,
          showId: s.showId,
          seatLabel: s.seatLabel,
          statusId: s.statusId,
          price: s.price,
          orderId: s.orderId,
          holdUntil: s.holdUntil,
        } as any);
        await seatRepo.save(seatOrm);
      }
    }
  }

  async findById(id: string, city: string): Promise<DomainShow | null> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    const orm = await repo.findOne({ where: { id }, relations: ['seats'] });
    if (!orm) return null;
    const seats = (orm.seats || []).map(s => ({
      id: s.id,
      showId: s.showId,
      seatLabel: s.seatLabel,
      statusId: s.statusId,
      price: s.price,
      orderId: s.orderId,
      holdUntil: s.holdUntil,
    }));
    return new DomainShow(orm.id, orm.movieId, orm.formatId, orm.languageId, orm.auditoriumId, orm.auditoriumName, orm.startTime, orm.endTime, seats as any);
  }

  async findConflictingShows(auditoriumId: string, startTime: Date, endTime: Date, city: string): Promise<DomainShow[]> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    const results = await repo.createQueryBuilder('s')
      .where('s.auditorium_id = :auditoriumId', { auditoriumId })
      .andWhere('NOT (s.end_time <= :startTime OR s.start_time >= :endTime)', { startTime, endTime })
      .getMany();
    return results.map(r => new DomainShow(r.id, r.movieId, r.formatId, r.languageId, r.auditoriumId, r.auditoriumName, r.startTime, r.endTime, []));
  }
}
