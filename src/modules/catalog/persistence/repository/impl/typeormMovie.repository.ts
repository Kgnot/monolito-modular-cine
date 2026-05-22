import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { Movie } from '../../entity/movie.entity';
import { MovieRepository } from '../interface/movie.repository.interface';
import { City } from '../../../../../database/region';

@Injectable()
export class TypeOrmMovieRepository implements MovieRepository {
  private readonly city: City = City.CENTRAL; // TODO: Make city context aware

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
  ) {}

  private getRepository() {
    return this.geoDatasourceService.getRepository(Movie, this.city);
  }

  async save(movie: Movie): Promise<Movie> {
    const repo = this.getRepository();
    const directors = movie.directors ?? [];
    // Prevent TypeORM from trying to manage the many-to-many join automatically
    // so we can control insert and create the join table if missing.
    const movieToSave: any = { ...movie };
    movieToSave.directors = undefined;
    const saved = await repo.save(movieToSave as any);

    if (directors && directors.length > 0) {
      for (const director of directors) {
        try {
          await repo.query(
            'INSERT INTO public.movie_director (movie_id, film_director_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [saved.id, director.id],
          );
        } catch (err: any) {
          const msg = String(err?.message || err);
          if (msg.includes('does not exist') || msg.includes('relation "movie_director"')) {
            // Try to create join table and retry once
            await repo.query(
              `CREATE TABLE IF NOT EXISTS public.movie_director (
                movie_id uuid NOT NULL,
                film_director_id uuid NOT NULL,
                PRIMARY KEY (movie_id, film_director_id)
              )`,
            );
            await repo.query(
              'INSERT INTO public.movie_director (movie_id, film_director_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
              [saved.id, director.id],
            );
          } else {
            throw err;
          }
        }
      }
    }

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
      .where('movie.genreId IS NOT NULL')
      .orderBy('movie.releaseDate', 'DESC')
      .addOrderBy('movie.title', 'ASC')
      .getMany();
  }

  async delete(id: string): Promise<void> {
    await this.getRepository().delete(id);
  }
}
