import {
  Injectable,
  Inject,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import {
  type SchedulingApi,
} from '@modules/scheduling/api/scheduling.api';
import { SCHEDULING_API } from '@modules/scheduling/persistence/repository/tokens';
import {
  CATALOG_UNIT_OF_WORK,
  type ICatalogUnitOfWork,
} from '@modules/catalog/persistence/unit-of-work.interface';
import { City } from '@database/region';
import { Movie } from '@modules/catalog/persistence/entity';
import { MovieServiceMapper } from '@modules/catalog/service/mapper/movie-service.mapper';
import { MovieServiceDto } from '@modules/catalog/service/dto/movie-service.dto';
import { CreateMovieCommand } from '@modules/catalog/service/usecase/command/create-movie.command';

@Injectable()
export class CreateMovieUseCase {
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

  async execute(cmd: CreateMovieCommand): Promise<MovieServiceDto> {
    const title = this.requireText(cmd.title, 'title');
    const durationMin = cmd.durationMin;
    if (!Number.isInteger(durationMin) || durationMin <= 0)
      throw new BadRequestException('durationMin must be a positive integer');
    const rating = this.requireText(cmd.rating, 'rating');
    const releaseDate = cmd.releaseDate;
    if (!releaseDate) throw new BadRequestException('releaseDate is required');

    const savedMovie = await this.unitOfWork.execute(
      City.CENTRAL,
      async (factory) => {
        const genreRepo = factory.genre();
        const directorRepo = factory.filmDirector();
        const movieRepo = factory.movie();

        const genre = await genreRepo.findById(cmd.genreId as any);
        if (!genre)
          throw new NotFoundException(`Genre ${cmd.genreId} not found`);

        const directors = [] as any[];
        if (cmd.directorIds && cmd.directorIds.length) {
          for (const id of cmd.directorIds) {
            const d = await directorRepo.findById(id);
            if (!d) throw new NotFoundException(`Director ${id} not found`);
            directors.push(d);
          }
        }

        const movie = new Movie();
        movie.title = title;
        movie.durationMin = durationMin;
        movie.rating = rating;
        movie.synopsis = cmd.synopsis ?? null;
        movie.releaseDate = releaseDate;
        movie.genre = genre as any;
        movie.genreId = genre.id as any;
        movie.directors = directors as any;

        const saved = await movieRepo.save(movie);

        return (await movieRepo.findById(saved.id)) ?? saved;
      },
    );

    const response = MovieServiceMapper.toDto(savedMovie);

    await Promise.all(
      this.getSyncCities().map((city) =>
        this.schedulingApi.createMovie(city, MovieServiceMapper.toSchedulingMovie(response)),
      ),
    );
    return response;
  }
}
