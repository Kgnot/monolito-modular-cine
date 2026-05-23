import { Movie } from '../../persistence/entity/movie.entity';

export interface ReadonlyMovieRepository {
  findById(id: string, city: string): Promise<Movie | null>;
}
