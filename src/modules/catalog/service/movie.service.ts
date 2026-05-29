import { Injectable, Inject, BadRequestException, NotFoundException, ConflictException } from '@nestjs/common';
import { MOVIE_REPOSITORY, GENRE_REPOSITORY, FILM_DIRECTOR_REPOSITORY, type MovieRepository, type GenreRepository, type FilmDirectorRepository } from '../persistence/repository/interface';
import { CreateMovieDto, UpdateMovieDto } from '../api';
import { MovieResponseDto } from '../api/dto/responses/movie.response';
import { Movie } from '../persistence/entity';
@Injectable()
export class MovieService {
  constructor(
    @Inject(MOVIE_REPOSITORY) private readonly movieRepo: MovieRepository,
    @Inject(GENRE_REPOSITORY) private readonly genreRepo: GenreRepository,
    @Inject(FILM_DIRECTOR_REPOSITORY) private readonly directorRepo: FilmDirectorRepository,
  ) {}

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').toString().trim();
    if (!normalized) throw new BadRequestException(`${field} is required`);
    return normalized;
  }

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

  async createMovie(dto: CreateMovieDto): Promise<MovieResponseDto> {
    const title = this.requireText(dto.title, 'title');
    const durationMin = dto.durationMin;
    if (!Number.isInteger(durationMin) || durationMin <= 0) throw new BadRequestException('durationMin must be a positive integer');
    const rating = this.requireText(dto.rating, 'rating');
    const releaseDate = dto.releaseDate;
    if (!releaseDate) throw new BadRequestException('releaseDate is required');

    const genre = await this.genreRepo.findById(dto.genreId);
    if (!genre) throw new NotFoundException(`Genre ${dto.genreId} not found`);

    const directors = [] as any[];
    if (dto.directorIds && dto.directorIds.length) {
      for (const id of dto.directorIds) {
        const d = await this.directorRepo.findById(id);
        if (!d) throw new NotFoundException(`Director ${id} not found`);
        directors.push(d);
      }
    }

    const movie = new Movie();
    movie.title = title;
    movie.durationMin = durationMin;
    movie.rating = rating;
    movie.synopsis = dto.synopsis ?? null;
    movie.releaseDate = releaseDate;
    movie.genre = genre;
    movie.genreId = genre.id;
    movie.directors = directors;

    const saved = await this.movieRepo.save(movie);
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

  async updateMovie(id: string, dto: UpdateMovieDto): Promise<MovieResponseDto> {
    const existing = await this.movieRepo.findById(id);
    if (!existing) throw new NotFoundException(`Movie ${id} not found`);

    if (dto.title !== undefined) existing.title = this.requireText(dto.title, 'title');
    if (dto.durationMin !== undefined) {
      if (!Number.isInteger(dto.durationMin) || dto.durationMin <= 0) throw new BadRequestException('durationMin must be a positive integer');
      existing.durationMin = dto.durationMin;
    }
    if (dto.rating !== undefined) existing.rating = this.requireText(dto.rating, 'rating');
    if (dto.synopsis !== undefined) existing.synopsis = dto.synopsis;
    if (dto.releaseDate !== undefined) existing.releaseDate = dto.releaseDate;
    if (dto.isActive !== undefined) existing.isActive = dto.isActive;
    if (dto.genreId !== undefined) {
      const genre = await this.genreRepo.findById(dto.genreId);
      if (!genre) throw new NotFoundException(`Genre ${dto.genreId} not found`);
      existing.genre = genre;
      existing.genreId = genre.id;
    }
    if (dto.directorIds !== undefined) {
      const directors: any[] = [];
      for (const idd of dto.directorIds) {
        const d = await this.directorRepo.findById(idd);
        if (!d) throw new NotFoundException(`Director ${idd} not found`);
        directors.push(d);
      }
      existing.directors = directors;
    }

    const saved = await this.movieRepo.save(existing);
    return this.mapMovie(saved);
  }

  async deleteMovie(id: string): Promise<void> {
    const existing = await this.movieRepo.findById(id);
    if (!existing) throw new NotFoundException(`Movie ${id} not found`);
    await this.movieRepo.delete(id);
  }
}
