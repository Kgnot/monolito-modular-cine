import { Injectable } from '@nestjs/common';
import { ShowRepository } from '../i/ShowRepository';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Show } from '../../entity/show.entity';
import { ShowSeat } from '../../entity/showSeat.entity';
import { Result } from '@shared/utils/Result';
import { BaseRepository } from '@modules/scheduling/persistence/repository/base.repository';
import type { QueryRunner } from 'typeorm';
import { ShowFilters } from '@modules/scheduling/persistence/repository/typeorm/filters/show.filters';

@Injectable()
export class TypeOrmShowRepository
  extends BaseRepository
  implements ShowRepository
{
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async findAll(): Promise<Result<Show[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Show,
        this.city,
        this.queryRunner,
      );
      return this.queryRunner
        ? repo.createQueryBuilder('s').setLock('pessimistic_read').getMany()
        : repo.find();
    });
  }

  //find by filters:
  async findByFilters(filters: ShowFilters): Promise<Result<Show[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(Show, this.city, this.queryRunner);
      const qb = repo.createQueryBuilder('s');

      if (filters.date) {
        qb.andWhere('DATE(s.start_time) = :date', { date: filters.date });
      } else if (filters.dateFrom || filters.dateTo) {
        if (filters.dateFrom) {
          qb.andWhere('s.start_time >= :dateFrom', { dateFrom: new Date(filters.dateFrom) });
        }
        if (filters.dateTo) {
          // incluir todo el día de dateTo
          const to = new Date(filters.dateTo);
          to.setHours(23, 59, 59, 999);
          qb.andWhere('s.start_time <= :dateTo', { dateTo: to });
        }
      } else {
        // default: esta semana
        const now = new Date();
        const weekLater = new Date();
        weekLater.setDate(now.getDate() + 7);
        qb.andWhere('s.start_time >= :now', { now });
        qb.andWhere('s.start_time <= :weekLater', { weekLater });
      }

      if (filters.movieId) {
        qb.andWhere('s.movie_id = :movieId', { movieId: filters.movieId });
      }
      if (filters.auditoriumId) {
        qb.andWhere('s.auditorium_id = :auditoriumId', { auditoriumId: filters.auditoriumId });
      }

      return qb.orderBy('s.start_time', 'ASC').getMany();
    });
  }

  async save(show: Show): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Show,
        this.city,
        this.queryRunner,
      );

      if (this.queryRunner) {
        await this.queryRunner.manager.save(Show, show);
      } else {
        await repo.save(show);
      }

      if (show.seats?.length) {
        const sRepo = this.geoDataSource.getRepository(
          ShowSeat,
          this.city,
          this.queryRunner,
        );
        if (this.queryRunner) {
          await this.queryRunner.manager.save(ShowSeat, show.seats);
        } else {
          await sRepo.save(show.seats);
        }
      }
    });
  }

  async findById(id: string): Promise<Result<Show>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Show,
        this.city,
        this.queryRunner,
      );

      if (this.queryRunner) {
        const show = await repo
          .createQueryBuilder('s')
          .where('s.id = :id', { id })
          .setLock('pessimistic_write')
          .getOne();

        if (!show) throw new Error('Show not found');

        const sRepo = this.geoDataSource.getRepository(
          ShowSeat,
          this.city,
          this.queryRunner,
        );
        show.seats = await sRepo
          .createQueryBuilder('ss')
          .where('ss.show_id = :id', { id })
          .setLock('pessimistic_write')
          .getMany();

        return show;
      }

      const show = await repo.findOne({ where: { id }, relations: ['seats'] });
      if (!show) throw new Error('Show not found');
      return show;
    });
  }

  async findConflictingShows(
    auditoriumId: string,
    startTime: Date,
    durationMin: number,
  ): Promise<Result<Show[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Show,
        this.city,
        this.queryRunner,
      );
      return repo
        .createQueryBuilder('s')
        .where('s.auditorium_id = :auditoriumId', { auditoriumId })
        .andWhere(
          's.start_time < (CAST(:startTime AS timestamp) + make_interval(mins => CAST(:durationMin AS int)))',
          { startTime, durationMin },
        )
        .andWhere(
          'CAST(:startTime AS timestamp) < (s.start_time + make_interval(mins => COALESCE(s.duration_min, 0)))',
          { startTime },
        )
        .getMany();
    });
  }

  async delete(id: string): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Show,
        this.city,
        this.queryRunner,
      );

      if (this.queryRunner) {
        await this.queryRunner.manager.delete(Show, { id });
      } else {
        const result = await repo.delete({ id });
        if ((result.affected ?? 0) === 0) throw new Error('Show not found');
      }
    });
  }
}
