import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../persistence/repository/tokens';
import type { GeoRepositoryFactory } from '../persistence/factory/geo-city-repository.factory';
import { Movie } from '../persistence/entity/movie.entity';
import { City } from '@database/region';
import { CreateMovieDto, MovieResponseDto, UpdateMovieDto } from '../controller/dto/movie.dto';
import { applyCreateMovie, applyUpdateMovie, toMovieResponse } from '../controller/mappers/movie.mapper';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class MovieService {
  constructor(
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory,
  ) {}

  async findById(id: string, city: string): Promise<MovieResponseDto | null> {
    const result = await this.geoFactory
      .forCity(city as City)
      .movieRepository()
      .findById(id);
    if (result.isError()) return null;
    return toMovieResponse(result.getValue());
  }

  async findAll(city: string): Promise<MovieResponseDto[]> {
    const result = await this.geoFactory
      .forCity(city as City)
      .movieRepository()
      .findAll();
    if (result.isError()) return [];
    return result.getValue().map(toMovieResponse);
  }

  async create(city: string, dto: CreateMovieDto): Promise<MovieResponseDto> {
    const movie = applyCreateMovie(new Movie(), dto);
    movie.id = uuidv4();
    const result = await this.geoFactory
      .forCity(city as City)
      .movieRepository()
      .save(movie);
    if (result.isError()) throw result.getError();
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
    return toMovieResponse(result.getValue());
  }

  async delete(city: string, id: string): Promise<void> {
    const repo = this.geoFactory.forCity(city as City).movieRepository();
    const findResult = await repo.findById(id);
    if (findResult.isError() || !findResult.getValue()) throw new NotFoundException('Movie not found');

    const deleteResult = await repo.deleteById(id);
    if (deleteResult.isError()) throw deleteResult.getError();
  }
}
