import { Injectable, Optional } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { Movie } from '../../entity/movie.entity';
import { MovieRepository } from '../interface/movie.repository.interface';
import { City } from '../../../../../database/region';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class TypeOrmMovieRepository implements MovieRepository {

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
    @Optional() private readonly city: City = City.CENTRAL,
    @Optional() private readonly queryRunner?: QueryRunner,
  ) {}

  private getRepository() {
    return this.geoDatasourceService.getRepository(Movie, this.city, this.queryRunner);
  }

  async save(movie: Movie): Promise<Movie> {
    const repo = this.getRepository();
    const directorsProvided = movie.directors;
    const movieToSave: any = { ...movie };
    movieToSave.directors = undefined;

    let saved: Movie;

    // Use a transaction so movie save and join-table synchronization are atomic.
    await repo.manager.transaction(async manager => {
      const movieRepo = manager.getRepository(Movie);
      saved = await movieRepo.save(movieToSave as any);

      if (directorsProvided === undefined) {
        return;
      }

      // If the join table doesn't exist, skip synchronization instead of creating it.
      try {
        await manager.query('SELECT 1 FROM public.movie_director LIMIT 1');
      } catch (err) {
        // Table missing or inaccessible; avoid modifying DB schema here.
        return;
      }

      // Read existing linked director ids
      const existingRows: Array<{ film_director_id: string }> = await manager.query(
        'SELECT film_director_id FROM public.movie_director WHERE movie_id = $1',
        [saved.id],
      );
      const existingIds = new Set(existingRows.map(r => String(r.film_director_id)));
      const desiredIds = new Set((directorsProvided || []).map(d => d.id));

      // Insert missing
      for (const id of desiredIds) {
        if (!existingIds.has(id)) {
          await manager.query(
            'INSERT INTO public.movie_director (movie_id, film_director_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [saved.id, id],
          );
        }
      }

      // Delete removed
      for (const id of existingIds) {
        if (!desiredIds.has(id)) {
          await manager.query('DELETE FROM public.movie_director WHERE movie_id = $1 AND film_director_id = $2', [saved.id, id]);
        }
      }
    });

    // `saved` is assigned inside transaction
    // @ts-ignore - TypeScript may think saved is possibly undefined, but transaction always sets it.
    return saved;
  }

  async findById(id: string): Promise<Movie | null> {
    return this.getRepository().findOne({ where: { id }, relations: { genre: true, directors: true } });
  }

  async findAll(): Promise<Movie[]> {
    return this.getRepository().find({ relations: { genre: true, directors: true }, order: { releaseDate: 'DESC', title: 'ASC' } });
  }

  async findByGenreId(genreId: string): Promise<Movie[]> {
    return this.getRepository().find({ where: { genreId }, relations: { genre: true, directors: true }, order: { releaseDate: 'DESC', title: 'ASC' } });
  }

  async findByDirectorId(directorId: string): Promise<Movie[]> {
    return this.getRepository()
      .createQueryBuilder('movie')
      .leftJoinAndSelect('movie.genre', 'genre')
      .leftJoinAndSelect('movie.directors', 'directors')
      .innerJoin('movie.directors', 'filterDirector', 'filterDirector.id = :directorId', { directorId })
      .orderBy('movie.releaseDate', 'DESC')
      .addOrderBy('movie.title', 'ASC')
      .getMany();
  }

  async delete(id: string): Promise<void> {
    await this.getRepository().delete(id);
  }
}
