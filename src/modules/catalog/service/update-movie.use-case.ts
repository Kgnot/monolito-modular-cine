import { Injectable, Inject, BadRequestException, NotFoundException } from '@nestjs/common';
import { UpdateMovieDto } from '../api';
import type { ICatalogUnitOfWork } from '../persistence/unit-of-work.interface';
import { CATALOG_UNIT_OF_WORK } from '../persistence/unit-of-work.interface';
import { City } from '../../../database/region';

@Injectable()
export class UpdateMovieUseCase {
  constructor(@Inject(CATALOG_UNIT_OF_WORK) private readonly unitOfWork: ICatalogUnitOfWork) {}

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').toString().trim();
    if (!normalized) throw new BadRequestException(`${field} is required`);
    return normalized;
  }

  async execute(id: string, dto: UpdateMovieDto) {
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
