import { Inject, Injectable } from '@nestjs/common';
import { City } from '@database/region';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../../persistence/repository/factory/geo-city-repository.factory';
import type { GeoRepositoryFactory } from '../../persistence/repository/factory/geo-city-repository.factory';
import { Result } from '@shared/utils/Result';
import {
  SaveSnackOrderDto,
  SnackOrderDto,
  toSnackOrderDto,
  toSnackOrderEntity,
} from '../dto/snack-order.dto';

// snacks orders only reached by ticketers
@Injectable()
export class SnackOrderService {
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

  async save(
    city: City,
    order: SaveSnackOrderDto,
  ): Promise<Result<SnackOrderDto>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackOrder()
      .save(toSnackOrderEntity(order));
    return this.mapResult(result, toSnackOrderDto);
  }

  deleteById(city: City, id: string) {
    return this.geoFactory.forCity(city).snackOrder().deleteById(id);
  }

  async findById(city: City, id: string): Promise<Result<SnackOrderDto>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackOrder()
      .findById(id);
    return this.mapResult(result, toSnackOrderDto);
  }

  async findAll(city: City): Promise<Result<SnackOrderDto[]>> {
    const result = await this.geoFactory.forCity(city).snackOrder().findAll();
    return this.mapResult(result, (orders) => orders.map(toSnackOrderDto));
  }

  async findByStatus(
    city: City,
    statusId: number,
  ): Promise<Result<SnackOrderDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackOrder()
      .findByStatus(statusId);
    return this.mapResult(result, (orders) => orders.map(toSnackOrderDto));
  }

  async findByMultiplexId(
    city: City,
    multiplexId: string,
  ): Promise<Result<SnackOrderDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackOrder()
      .findByMultiplexId(multiplexId);
    return this.mapResult(result, (orders) => orders.map(toSnackOrderDto));
  }
}
