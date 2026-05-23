import { Movie } from '../../persistence/entity/movie.entity';

export interface ReadonlyMovieRepository {
  findById(id: string, city: string): Promise<Movie | null>;
  findAll(city: string): Promise<Movie[]>;
  save(movie: Movie, city: string): Promise<Movie>;
  deleteById(id: string, city: string): Promise<void>;
}
