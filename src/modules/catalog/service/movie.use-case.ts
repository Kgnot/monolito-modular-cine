import { Injectable, Inject, BadRequestException, NotFoundException } from '@nestjs/common';
import { MovieService } from './movie.service';
import { GENRE_REPOSITORY, FILM_DIRECTOR_REPOSITORY, type GenreRepository, type FilmDirectorRepository } from '../persistence/repository/interface';
import { CreateMovieDto, UpdateMovieDto } from '../api';
import { Movie } from '../persistence/entity';

@Injectable()
export class MovieUseCase {
  constructor(
    private readonly movieService: MovieService,
    @Inject(GENRE_REPOSITORY) private readonly genreRepo: GenreRepository,
    @Inject(FILM_DIRECTOR_REPOSITORY) private readonly directorRepo: FilmDirectorRepository,
  ) {}

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').toString().trim();
    if (!normalized) throw new BadRequestException(`${field} is required`);
    return normalized;
  }

  async createMovie(dto: CreateMovieDto) {
    const title = this.requireText(dto.title, 'title');
    const durationMin = dto.durationMin;
    if (!Number.isInteger(durationMin) || durationMin <= 0) throw new BadRequestException('durationMin must be a positive integer');
    const rating = this.requireText(dto.rating, 'rating');
    const releaseDate = dto.releaseDate;
    if (!releaseDate) throw new BadRequestException('releaseDate is required');

    const genre = await this.genreRepo.findById(dto.genreId as any);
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

    return this.movieService.saveMovie(movie);
  }

  async updateMovie(id: string, dto: UpdateMovieDto) {
    const existingDto = await this.movieService.getMovie(id);
    // load entity for update via repository (movieService doesn't expose entity), so use repo via movieService? Simpler: fetch movie via repo through movieService using a private method not available — instead re-fetch entity via movieRepo through movieService not exposed. We'll load via creating a fresh Movie and copying fields.
    // For simplicity, use the movieService.getMovie to get DTO then perform update with repo via building a Movie entity.
    const existing = {} as Movie;
    existing.id = id as any;
    existing.title = dto.title ?? existingDto.title;
    existing.durationMin = dto.durationMin ?? existingDto.durationMin;
    existing.rating = dto.rating ?? existingDto.rating;
    existing.synopsis = dto.synopsis ?? existingDto.synopsis ?? null;
    existing.releaseDate = dto.releaseDate ?? existingDto.releaseDate;
    existing.isActive = dto.isActive ?? existingDto.isActive;

    if (dto.genreId !== undefined) {
      const genre = await this.genreRepo.findById(dto.genreId as any);
      if (!genre) throw new NotFoundException(`Genre ${dto.genreId} not found`);
      existing.genre = genre as any;
      existing.genreId = genre.id as any;
    }

    if (dto.directorIds !== undefined) {
      const dirs: any[] = [];
      for (const did of dto.directorIds) {
        const d = await this.directorRepo.findById(did);
        if (!d) throw new NotFoundException(`Director ${did} not found`);
        dirs.push(d);
      }
      existing.directors = dirs as any;
    }

    return this.movieService.saveMovie(existing);
  }
}
