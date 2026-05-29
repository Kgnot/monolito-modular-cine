import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { MOVIE_REPOSITORY, type MovieRepository } from '../persistence/repository/interface';
import { MovieResponseDto } from '../api/dto/responses/movie.response';
import { Movie } from '../persistence/entity';

@Injectable()
export class MovieService {
  constructor(@Inject(MOVIE_REPOSITORY) private readonly movieRepo: MovieRepository) {}

  private mapMovie(m: any): MovieResponseDto {
    return {
      id: m.id,
      title: m.title,
      synopsis: m.synopsis ?? null,
      durationMin: m.durationMin,
      rating: m.rating,
      releaseDate: m.releaseDate,
      isActive: !!m.isActive,
      createdAt: m.createdAt ?? new Date(0),
      updatedAt: m.updatedAt ?? new Date(0),
      genre: {
        id: m.genre?.id,
        name: m.genre?.name,
      },
      directors: (m.directors ?? []).map((d: any) => ({ id: d.id, name: d.name })),
    } as MovieResponseDto;
  }

  async saveMovie(entity: Movie): Promise<MovieResponseDto> {
    const saved = await this.movieRepo.save(entity);
    return this.mapMovie(saved);
  }

  async listMovies(): Promise<MovieResponseDto[]> {
    const list = await this.movieRepo.findAll();
    return list.map(m => this.mapMovie(m));
  }

  async getMoviesByGenre(genreId: string): Promise<MovieResponseDto[]> {
    const list = await this.movieRepo.findByGenreId(genreId);
    return list.map(m => this.mapMovie(m));
  }

  async getMoviesByDirector(directorId: string): Promise<MovieResponseDto[]> {
    const list = await this.movieRepo.findByDirectorId(directorId);
    return list.map(m => this.mapMovie(m));
  }

  async getMovie(id: string): Promise<MovieResponseDto> {
    const m = await this.movieRepo.findById(id);
    if (!m) throw new NotFoundException(`Movie ${id} not found`);
    return this.mapMovie(m);
  }

  async deleteMovie(id: string): Promise<void> {
    const existing = await this.movieRepo.findById(id);
    if (!existing) throw new NotFoundException(`Movie ${id} not found`);
    await this.movieRepo.delete(id);
  }
}
