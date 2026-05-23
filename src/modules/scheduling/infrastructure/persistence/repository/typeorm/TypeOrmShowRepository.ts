import { ShowRepository } from '../../../../domain/repositories/ShowRepository';
import { Show as DomainShow } from '../../../../domain/entities/Show';
import { GeoDatasourceService } from '../../../../../../src/database/geo-datasource.service';
import { City } from '../../../../../../src/database/region';
import { Show } from '../../../entity/show.entity';
import { ShowSeat } from '../../../entity/showSeat.entity';

export class TypeOrmShowRepository implements ShowRepository {
  constructor(private readonly geoDatasource: GeoDatasourceService) {}

  private repo(city: City, queryRunner?: any) {
    return this.geoDatasource.getRepository(Show, city as City, queryRunner);
  }

  private seatRepo(city: City, queryRunner?: any) {
    return this.geoDatasource.getRepository(ShowSeat, city as City, queryRunner);
  }

  async save(domain: DomainShow, city: string, queryRunner?: any): Promise<void> {
    const dsCity = city as City;
    const repo = this.repo(dsCity, queryRunner);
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

    if (queryRunner) {
      await queryRunner.manager.save(orm);
    } else {
      await repo.save(orm);
    }

    if (domain.seats && domain.seats.length) {
      const sRepo = this.seatRepo(dsCity, queryRunner);
      for (const s of domain.seats) {
        const seatOrm = sRepo.create({
          id: s.id,
          showId: s.showId,
          seatLabel: s.seatLabel,
          statusId: s.statusId,
          price: s.price,
          orderId: s.orderId,
          holdUntil: s.holdUntil,
        } as any);
        if (queryRunner) {
          await queryRunner.manager.save(seatOrm);
        } else {
          await sRepo.save(seatOrm);
        }
      }
    }
  }

  async findById(id: string, city: string, queryRunner?: any): Promise<DomainShow | null> {
    const dsCity = city as City;
    const repo = this.repo(dsCity, queryRunner);

    let orm: any | undefined;
    if (queryRunner) {
      orm = await repo.createQueryBuilder('s')
        .where('s.id = :id', { id })
        .setLock('pessimistic_write')
        .getOne();
    } else {
      orm = await repo.findOne({ where: { id }, relations: ['seats'] });
    }

    if (!orm) return null;

    let seats: any[] = [];
    if (queryRunner) {
      const sRepo = this.seatRepo(dsCity, queryRunner);
      seats = await sRepo.createQueryBuilder('ss')
        .where('ss.show_id = :id', { id })
        .setLock('pessimistic_write')
        .getMany();
    } else {
      seats = orm.seats || [];
    }

    const mappedSeats = (seats || []).map(s => ({
      id: s.id,
      showId: s.showId,
      seatLabel: s.seatLabel,
      statusId: s.statusId,
      price: s.price,
      orderId: s.orderId,
      holdUntil: s.holdUntil,
    }));

    return new DomainShow(orm.id, orm.movieId, orm.formatId, orm.languageId, orm.auditoriumId, orm.auditoriumName, orm.startTime, orm.endTime, mappedSeats as any);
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
