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
    // `movie.directors` can be undefined (caller didn't provide), an array with items,
    // or an empty array (caller provided empty to clear associations). Keep the
    // original value so we can detect the difference.
    const directorsProvided = movie.directors;
    // Save movie without directors so TypeORM doesn't try to manage the join table.
    const movieToSave: any = { ...movie };
    movieToSave.directors = undefined;
    const saved = await repo.save(movieToSave as any);

    // Ensure join table exists and synchronize associations to match `directors`.
    const ensureJoinTable = async () => {
      try {
        await repo.query(`SELECT 1 FROM public.movie_director LIMIT 1`);
      } catch (err: any) {
        await repo.query(`CREATE TABLE IF NOT EXISTS public.movie_director (
          movie_id uuid NOT NULL,
          film_director_id uuid NOT NULL,
          PRIMARY KEY (movie_id, film_director_id)
        )`);
      }
    };

    if (directorsProvided !== undefined) {
      // Caller provided director associations (could be empty array to clear).
      await ensureJoinTable();
      // Read existing linked director ids
      const existingRows: Array<{ film_director_id: string }> = await repo.query(
        'SELECT film_director_id FROM public.movie_director WHERE movie_id = $1',
        [saved.id],
      );
      const existingIds = new Set(existingRows.map(r => String(r.film_director_id)));
      const desiredIds = new Set((directorsProvided || []).map(d => d.id));

      // Insert missing
      for (const id of desiredIds) {
        if (!existingIds.has(id)) {
          await repo.query(
            'INSERT INTO public.movie_director (movie_id, film_director_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [saved.id, id],
          );
        }
      }

      // Delete removed (if desiredIds is empty this will delete all)
      for (const id of existingIds) {
        if (!desiredIds.has(id)) {
          await repo.query('DELETE FROM public.movie_director WHERE movie_id = $1 AND film_director_id = $2', [saved.id, id]);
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
