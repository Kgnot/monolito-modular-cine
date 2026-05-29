import { Injectable } from '@nestjs/common';
import { ReadonlyMovieRepository } from '../i/MovieRepository';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Movie } from '../../entity/movie.entity';
import { Result } from '@shared/utils/Result';
import { BaseRepository } from '@modules/scheduling/persistence/repository/base.repository';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class TypeOrmReadonlyMovieRepository
  extends BaseRepository
  implements ReadonlyMovieRepository
{
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async findById(id: string): Promise<Result<Movie>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Movie,
        this.city,
        this.queryRunner,
      );
      const entity = await repo.findOne({ where: { id } });
      if (!entity) throw new Error('Movie not found');
      return entity;
    });
  }

  async findAll(): Promise<Result<Movie[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Movie,
        this.city,
        this.queryRunner,
      );
      return repo.find();
    });
  }

  async save(movie: Movie): Promise<Result<Movie>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Movie,
        this.city,
        this.queryRunner,
      );
      return repo.save(movie);
    });
  }

  async deleteById(id: string): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Movie,
        this.city,
        this.queryRunner,
      );
      const result = await repo.delete({ id });
      if ((result.affected ?? 0) === 0) {
        throw new Error('Movie not found');
      }
    });
  }
}
