import { Inject, Injectable } from '@nestjs/common';
import { City } from '@database/region';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../../persistence/repository/factory/geo-city-repository.factory';
import type { GeoRepositoryFactory } from '../../persistence/repository/factory/geo-city-repository.factory';
import { Result } from '@shared/utils/Result';
import {
  SaveSnackDto,
  SnackDto,
  toSnackDto,
  toSnackEntity,
} from '../dto/snack.dto';

// this service is for generic operations on snacks, like find by id, find all, etc.
// save method only avaliable for api, or event from central db
@Injectable()
export class SnackService {
  constructor(
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory,
  ) {}

  private mapResult<T, U>(
    result: Result<T>,
    mapper: (value: T) => U,
  ): Result<U> {
    if (result.isError()) {
      return Result.error(result.getError());
    }

    return Result.ok(mapper(result.getValue()), result.getErrors());
  }

  async save(city: City, snack: SaveSnackDto): Promise<Result<SnackDto>> {
    const result = await this.geoFactory
      .forCity(city)
      .snack()
      .save(toSnackEntity(snack));
    return this.mapResult(result, toSnackDto);
  }

  deleteById(city: City, id: string) {
    return this.geoFactory.forCity(city).snack().deleteById(id);
  }

  async findById(city: City, id: string): Promise<Result<SnackDto>> {
    const result = await this.geoFactory.forCity(city).snack().findById(id);
    return this.mapResult(result, toSnackDto);
  }

  async findAll(city: City): Promise<Result<SnackDto[]>> {
    const result = await this.geoFactory.forCity(city).snack().findAll();
    return this.mapResult(result, (snacks) => snacks.map(toSnackDto));
  }

  async findByCategory(
    city: City,
    category: string,
  ): Promise<Result<SnackDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .snack()
      .findByCategory(category);
    return this.mapResult(result, (snacks) => snacks.map(toSnackDto));
  }

  async findByName(city: City, name: string): Promise<Result<SnackDto[]>> {
    const result = await this.geoFactory.forCity(city).snack().findByName(name);
    return this.mapResult(result, (snacks) => snacks.map(toSnackDto));
  }
}
