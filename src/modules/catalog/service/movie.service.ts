import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import {
  MOVIE_REPOSITORY,
  type MovieRepository,
} from '../persistence/repository/interface';
import { Movie } from '../persistence/entity';
import { MovieServiceDto } from '@modules/catalog/service/dto/movie-service.dto';
import { MovieServiceMapper } from '@modules/catalog/service/mapper/movie-service.mapper';

@Injectable()
export class MovieService {
  constructor(
    @Inject(MOVIE_REPOSITORY) private readonly movieRepo: MovieRepository,
  ) {}


  async saveMovie(entity: Movie): Promise<MovieServiceDto> {
    const saved = await this.movieRepo.save(entity);
    return MovieServiceMapper.toDto(saved);
  }

  async listMovies(): Promise<MovieServiceDto[]> {
    const list = await this.movieRepo.findAll();
    return list.map((m) => MovieServiceMapper.toDto(m));
  }

  async getMoviesByGenre(genreId: number): Promise<MovieServiceDto[]> {
    const list = await this.movieRepo.findByGenreId(genreId);
    return list.map((m) => MovieServiceMapper.toDto(m));
  }

  async getMoviesByDirector(directorId: string): Promise<MovieServiceDto[]> {
    const list = await this.movieRepo.findByDirectorId(directorId);
    return list.map((m) => MovieServiceMapper.toDto(m));
  }

  async getMovie(id: string): Promise<MovieServiceDto> {
    const m = await this.movieRepo.findById(id);
    if (!m) throw new NotFoundException(`Movie ${id} not found`);
    return MovieServiceMapper.toDto(m);
  }

  async deleteMovie(id: string): Promise<void> {
    const existing = await this.movieRepo.findById(id);
    if (!existing) throw new NotFoundException(`Movie ${id} not found`);
    await this.movieRepo.delete(id);
  }
}
