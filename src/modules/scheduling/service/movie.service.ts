import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ReadonlyMovieRepository } from '../domain/repositories/MovieRepository';
import { MOVIE_READONLY_REPOSITORY } from '../persistence/repository/tokens';
import { Movie } from '../persistence/entity/movie.entity';
import { CreateMovieDto, MovieResponseDto, UpdateMovieDto } from '../application/dto/movie.dto';
import { applyCreateMovie, applyUpdateMovie, toMovieResponse } from '../application/mappers/movie.mapper';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class MovieService {
  constructor(@Inject(MOVIE_READONLY_REPOSITORY) private readonly repo: ReadonlyMovieRepository) {}

  async findById(id: string, city: string): Promise<MovieResponseDto | null> {
    const movie = await this.repo.findById(id, city);
    return movie ? toMovieResponse(movie) : null;
  }

  async findAll(city: string): Promise<MovieResponseDto[]> {
    const movies = await this.repo.findAll(city);
    return movies.map(toMovieResponse);
  }

  async create(city: string, dto: CreateMovieDto): Promise<MovieResponseDto> {
    const movie = applyCreateMovie(new Movie(), dto);
    movie.id = uuidv4();
    const saved = await this.repo.save(movie, city);
    return toMovieResponse(saved);
  }

  async update(city: string, id: string, dto: UpdateMovieDto): Promise<MovieResponseDto> {
    const movie = await this.repo.findById(id, city);
    if (!movie) throw new NotFoundException('Movie not found');
    const updated = applyUpdateMovie(movie, dto);
    const saved = await this.repo.save(updated, city);
    return toMovieResponse(saved);
  }

  async delete(city: string, id: string): Promise<void> {
    const movie = await this.repo.findById(id, city);
    if (!movie) throw new NotFoundException('Movie not found');
    await this.repo.deleteById(id, city);
  }
}
