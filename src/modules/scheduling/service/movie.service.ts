import { Inject, Injectable } from '@nestjs/common';
import { ReadonlyMovieRepository } from '../domain/repositories/MovieRepository';
import { MOVIE_READONLY_REPOSITORY } from '../persistence/repository/tokens';
import { Movie } from '../persistence/entity/movie.entity';

@Injectable()
export class MovieService {
  constructor(@Inject(MOVIE_READONLY_REPOSITORY) private readonly repo: ReadonlyMovieRepository) {}

  async findById(id: string, city: string): Promise<Movie | null> {
    return this.repo.findById(id, city);
  }

  async findAll(city: string): Promise<Movie[]> {
    const anyRepo = this.repo as any;
    if (typeof anyRepo.findAll === 'function') return anyRepo.findAll(city);
    return [];
  }
}
