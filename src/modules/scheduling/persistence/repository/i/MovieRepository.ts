import { Result } from '@shared/utils/Result';
import { Movie } from '../../entity';


export interface ReadonlyMovieRepository {
  findById(id: string): Promise<Result<Movie>>;
  findAll(): Promise<Result<Movie[]>>;
  save(movie: Movie): Promise<Result<Movie>>;
  deleteById(id: string): Promise<Result<void>>;
}
