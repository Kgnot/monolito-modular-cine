import {
  Injectable,
  Inject,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { City } from '@database/region';
import {
  CATALOG_UNIT_OF_WORK,
  type ICatalogUnitOfWork,
} from '@modules/catalog/persistence/unit-of-work.interface';
import { UpdateMovieCommand } from './command/update-movie.command';
import type { SchedulingApi } from '@modules/scheduling/api/scheduling.api';
import { SCHEDULING_API } from '@modules/scheduling/persistence/repository/tokens';
import { MovieServiceDto } from '@modules/catalog/service/dto/movie-service.dto';
import { MovieServiceMapper } from '@modules/catalog/service/mapper/movie-service.mapper';
import { FilmDirector } from '@modules/catalog/persistence/entity';

@Injectable()
export class UpdateMovieUseCase {
  constructor(
    @Inject(CATALOG_UNIT_OF_WORK)
    private readonly unitOfWork: ICatalogUnitOfWork,
    @Inject(SCHEDULING_API) private readonly schedulingApi: SchedulingApi,
  ) {}

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').toString().trim();
    if (!normalized) throw new BadRequestException(`${field} is required`);
    return normalized;
  }

  private getSyncCities(): City[] {
    return Object.values(City).filter((city) => city !== City.CENTRAL);
  }

  async execute(
    id: string,
    command: UpdateMovieCommand,
  ): Promise<MovieServiceDto> {
    const savedMovie = await this.unitOfWork.execute(
      City.CENTRAL,
      async (factory) => {
        const movieRepo = factory.movie();
        const genreRepo = factory.genre();
        const directorRepo = factory.filmDirector();

        const existing = await movieRepo.findById(id);
        if (!existing) throw new NotFoundException(`Movie ${id} not found`);

        if (command.title !== undefined)
          existing.title = this.requireText(command.title, 'title');
        if (command.durationMin !== undefined)
          existing.durationMin = command.durationMin;
        if (command.rating !== undefined)
          existing.rating = this.requireText(command.rating, 'rating');
        if (command.synopsis !== undefined)
          existing.synopsis = command.synopsis;
        if (command.releaseDate !== undefined)
          existing.releaseDate = command.releaseDate;
        if (command.isActive !== undefined)
          existing.isActive = command.isActive;

        if (command.genreId !== undefined) {
          const genre = await genreRepo.findById(command.genreId);
          if (!genre)
            throw new NotFoundException(`Genre ${command.genreId} not found`);
          existing.genre = genre;
          existing.genreId = genre.id;
        }

        if (command.directorIds !== undefined) {
          const directors: FilmDirector[] = [];
          for (const directorId of command.directorIds) {
            const director = await directorRepo.findById(directorId);
            if (!director)
              throw new NotFoundException(`Director ${directorId} not found`);
            directors.push(director);
          }
          existing.directors = directors;
        }

        const saved = await movieRepo.save(existing);
        const full = (await movieRepo.findById(saved.id)) ?? saved;
        return MovieServiceMapper.toDto(full);
      },
    );

    await Promise.all(
      this.getSyncCities().map((city) =>
        this.schedulingApi.updateMovie(
          city,
          savedMovie.id,
          MovieServiceMapper.toSchedulingMovie(savedMovie),
        ),
      ),
    );

    return savedMovie;
  }
}
