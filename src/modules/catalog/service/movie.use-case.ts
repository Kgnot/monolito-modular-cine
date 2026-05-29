import { Injectable, Inject, BadRequestException, NotFoundException } from '@nestjs/common';
import { MovieService } from './movie.service';
import { CreateMovieDto, UpdateMovieDto } from '../api';
import { Movie } from '../persistence/entity';
import type { ICatalogUnitOfWork } from '../persistence/unit-of-work.interface';
import { CATALOG_UNIT_OF_WORK } from '../persistence/unit-of-work.interface';
import { City } from '../../../database/region';

@Injectable()
export class MovieUseCase {
  constructor(
    private readonly movieService: MovieService,
    @Inject(CATALOG_UNIT_OF_WORK) private readonly unitOfWork: ICatalogUnitOfWork,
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

    return this.unitOfWork.execute(City.CENTRAL, async factory => {
      const genreRepo = factory.genre();
      const directorRepo = factory.filmDirector();
      const movieRepo = factory.movie();

      const genre = await genreRepo.findById(dto.genreId as any);
      if (!genre) throw new NotFoundException(`Genre ${dto.genreId} not found`);

      const directors = [] as any[];
      if (dto.directorIds && dto.directorIds.length) {
        for (const id of dto.directorIds) {
          const d = await directorRepo.findById(id);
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
      movie.genre = genre as any;
      movie.genreId = genre.id as any;
      movie.directors = directors as any;

      const saved = await movieRepo.save(movie);
      return {
        id: saved.id,
        title: saved.title,
        synopsis: saved.synopsis ?? null,
        durationMin: saved.durationMin,
        rating: saved.rating,
        releaseDate: saved.releaseDate,
        isActive: !!saved.isActive,
        createdAt: saved.createdAt ?? new Date(0),
        updatedAt: saved.updatedAt ?? new Date(0),
        genre: { id: saved.genre?.id, name: saved.genre?.name, createdAt: saved.genre?.createdAt ?? new Date(0), updatedAt: saved.genre?.updatedAt ?? new Date(0) },
        directors: (saved.directors ?? []).map((d: any) => ({ id: d.id, name: d.name, createdAt: d.createdAt ?? new Date(0), updatedAt: d.updatedAt ?? new Date(0) })),
      };
    });
  }

  async updateMovie(id: string, dto: UpdateMovieDto) {
    return this.unitOfWork.execute(City.CENTRAL, async factory => {
      const movieRepo = factory.movie();
      const genreRepo = factory.genre();
      const directorRepo = factory.filmDirector();

      const existing = await movieRepo.findById(id);
      if (!existing) throw new NotFoundException(`Movie ${id} not found`);

      if (dto.title !== undefined) existing.title = this.requireText(dto.title, 'title');
      if (dto.durationMin !== undefined) existing.durationMin = dto.durationMin;
      if (dto.rating !== undefined) existing.rating = this.requireText(dto.rating, 'rating');
      if (dto.synopsis !== undefined) existing.synopsis = dto.synopsis;
      if (dto.releaseDate !== undefined) existing.releaseDate = dto.releaseDate;
      if (dto.isActive !== undefined) existing.isActive = dto.isActive;

      if (dto.genreId !== undefined) {
        const genre = await genreRepo.findById(dto.genreId as any);
        if (!genre) throw new NotFoundException(`Genre ${dto.genreId} not found`);
        existing.genre = genre as any;
        existing.genreId = genre.id as any;
      }

      if (dto.directorIds !== undefined) {
        const dirs: any[] = [];
        for (const did of dto.directorIds) {
          const d = await directorRepo.findById(did);
          if (!d) throw new NotFoundException(`Director ${did} not found`);
          dirs.push(d);
        }
        existing.directors = dirs as any;
      }

      const saved = await movieRepo.save(existing);
      return {
        id: saved.id,
        title: saved.title,
        synopsis: saved.synopsis ?? null,
        durationMin: saved.durationMin,
        rating: saved.rating,
        releaseDate: saved.releaseDate,
        isActive: !!saved.isActive,
        createdAt: saved.createdAt ?? new Date(0),
        updatedAt: saved.updatedAt ?? new Date(0),
        genre: { id: saved.genre?.id, name: saved.genre?.name, createdAt: saved.genre?.createdAt ?? new Date(0), updatedAt: saved.genre?.updatedAt ?? new Date(0) },
        directors: (saved.directors ?? []).map((d: any) => ({ id: d.id, name: d.name, createdAt: d.createdAt ?? new Date(0), updatedAt: d.updatedAt ?? new Date(0) })),
      };
    });
  }
}
