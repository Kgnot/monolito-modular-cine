import { Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../persistence/repository/tokens';
import type { GeoRepositoryFactory } from '../persistence/factory/geo-city-repository.factory';
import { Movie } from '../persistence/entity/movie.entity';
import { City } from '@database/region';
import { CreateMovieDto, MovieResponseDto, UpdateMovieDto } from '../controller/dto/movie.dto';
import { applyCreateMovie, applyUpdateMovie, toMovieResponse } from '../controller/mappers/movie.mapper';
import { v4 as uuidv4 } from 'uuid';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

@Injectable()
export class MovieService {
  private readonly logger = new Logger(MovieService.name);
  private readonly CACHE_TTL = 60 * 30; // 30 minutos — películas cambian poco

  constructor(
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory,
  ) {}

  async findById(id: string, city: string): Promise<MovieResponseDto | null> {
    const cacheKey = `movie:${city}:${id}`;
    const cached = await this.cache.get<MovieResponseDto>(cacheKey);
    if (cached) {
      this.logger.debug(`Cache hit — ${cacheKey}`);
      return cached;
    }

    const result = await this.geoFactory
      .forCity(city as City)
      .movieRepository()
      .findById(id);
    if (result.isError()) return null;

    const dto = toMovieResponse(result.getValue());
    await this.cache.set(cacheKey, dto, this.CACHE_TTL);
    return dto;
  }

  async findAll(city: string): Promise<MovieResponseDto[]> {
    const cacheKey = `movies:${city}`;
    const cached = await this.cache.get<MovieResponseDto[]>(cacheKey);
    if (cached) {
      this.logger.debug(`Cache hit — ${cacheKey}`);
      return cached;
    }

    const result = await this.geoFactory
      .forCity(city as City)
      .movieRepository()
      .findAll();
    if (result.isError()) return [];

    const dtos = result.getValue().map(toMovieResponse);
    await this.cache.set(cacheKey, dtos, this.CACHE_TTL);
    return dtos;
  }

  async create(city: string, dto: CreateMovieDto): Promise<MovieResponseDto> {
    const movie = applyCreateMovie(new Movie(), dto);
    movie.id = uuidv4();
    const result = await this.geoFactory
      .forCity(city as City)
      .movieRepository()
      .save(movie);
    if (result.isError()) throw result.getError();

    await this.invalidateCity(city);
    return toMovieResponse(result.getValue());
  }

  async update(city: string, id: string, dto: UpdateMovieDto): Promise<MovieResponseDto> {
    const repo = this.geoFactory.forCity(city as City).movieRepository();
    const findResult = await repo.findById(id);
    if (findResult.isError() || !findResult.getValue()) throw new NotFoundException('Movie not found');

    const movie = findResult.getValue();
    const updated = applyUpdateMovie(movie, dto);
    const result = await repo.save(updated);
    if (result.isError()) throw result.getError();

    await this.invalidateCity(city);
    return toMovieResponse(result.getValue());
  }

  async delete(city: string, id: string): Promise<void> {
    const repo = this.geoFactory.forCity(city as City).movieRepository();
    const findResult = await repo.findById(id);
    if (findResult.isError() || !findResult.getValue()) throw new NotFoundException('Movie not found');

    const deleteResult = await repo.deleteById(id);
    if (deleteResult.isError()) throw deleteResult.getError();

    await this.invalidateCity(city);
  }

  private async invalidateCity(city: string): Promise<void> {
    await this.cache.del(`movies:${city}`);
    this.logger.debug(`Cache invalidado — movies:${city}`);
    // el findById se invalida solo al expirar — no vale la pena rastrear cada id
  }
}