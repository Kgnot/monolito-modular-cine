import { Movie } from '../../entity/movie.entity';

export const MOVIE_REPOSITORY = Symbol('MOVIE_REPOSITORY');

export interface MovieRepository {
  save(movie: Movie): Promise<Movie>;
  findById(id: string): Promise<Movie | null>;
  findAll(): Promise<Movie[]>;
  findByGenreId(genreId: string): Promise<Movie[]>;
  findByDirectorId(directorId: string): Promise<Movie[]>;
  delete(id: string): Promise<void>;
}
