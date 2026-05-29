import { Injectable } from '@nestjs/common';
import { ShowRepository } from '../../../../domain/repositories/ShowRepository';
import { Show as DomainShow } from '../../../../domain/entities/Show';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Show } from '../../../../persistence/entity/show.entity';
import { ShowSeat } from '../../../../persistence/entity/showSeat.entity';

@Injectable()
export class TypeOrmShowRepository implements ShowRepository {
  constructor(private readonly geoDatasource: GeoDatasourceService) {}

  private repo(city: City, queryRunner?: any) {
    return this.geoDatasource.getRepository(Show, city as City, queryRunner);
  }

  private seatRepo(city: City, queryRunner?: any) {
    return this.geoDatasource.getRepository(ShowSeat, city as City, queryRunner);
  }

  async findAll(city: string, queryRunner?: any): Promise<DomainShow[]> {
    const dsCity = city as City;
    const repo = this.repo(dsCity, queryRunner);
    const results = queryRunner
      ? await repo.createQueryBuilder('s').setLock('pessimistic_read').getMany()
      : await repo.find();

    return results.map(r => new DomainShow(r.id, r.movieId, r.formatId, r.languageId, r.auditoriumId, r.startTime, r.durationMin, r.basePrice, []));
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
      startTime: domain.startTime,
      durationMin: domain.durationMin,
      basePrice: domain.basePrice,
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
          seatId: s.seatId,
          statusId: s.statusId,
          reservedUntil: s.reservedUntil,
          customerId: s.customerId,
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
      seatId: s.seatId,
      statusId: s.statusId,
      reservedUntil: s.reservedUntil,
      customerId: s.customerId,
    }));

    return new DomainShow(orm.id, orm.movieId, orm.formatId, orm.languageId, orm.auditoriumId, orm.startTime, orm.durationMin, orm.basePrice, mappedSeats as any);
  }

  async findConflictingShows(auditoriumId: string, startTime: Date, durationMin: number, city: string): Promise<DomainShow[]> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    const results = await repo.createQueryBuilder('s')
      .where('s.auditorium_id = :auditoriumId', { auditoriumId })
      .andWhere('s.start_time < (CAST(:startTime AS timestamp) + make_interval(mins => CAST(:durationMin AS int)))', { startTime, durationMin })
      .andWhere('CAST(:startTime AS timestamp) < (s.start_time + make_interval(mins => COALESCE(s.duration_min, 0)))', { startTime })
      .getMany();
    return results.map(r => new DomainShow(r.id, r.movieId, r.formatId, r.languageId, r.auditoriumId, r.startTime, r.durationMin, r.basePrice, []));
  }

  async delete(id: string, city: string, queryRunner?: any): Promise<void> {
    const dsCity = city as City;
    const repo = this.repo(dsCity, queryRunner);

    if (queryRunner) {
      await queryRunner.manager.delete(Show, { id });
    } else {
      await repo.delete({ id });
    }
  }
}
