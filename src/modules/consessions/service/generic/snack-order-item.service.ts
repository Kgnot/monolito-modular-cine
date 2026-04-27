import { Inject, Injectable } from '@nestjs/common';
import { City } from '@database/region';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../../persistence/repository/factory/geo-city-repository.factory';
import type { GeoRepositoryFactory } from '../../persistence/repository/factory/geo-city-repository.factory';
import { Result } from '@shared/utils/Result';
import {
  SaveSnackOrderItemDto,
  SnackOrderItemDto,
  toSnackOrderItemDto,
  toSnackOrderItemEntity,
} from '../dto/snack-order-item.dto';

@Injectable()
export class SnackOrderItemService {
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
    item: SaveSnackOrderItemDto,
  ): Promise<Result<SnackOrderItemDto>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackOrderItem()
      .save(toSnackOrderItemEntity(item));
    return this.mapResult(result, toSnackOrderItemDto);
  }

  deleteById(city: City, id: number, orderId: string) {
    return this.geoFactory
      .forCity(city)
      .snackOrderItem()
      .deleteById(id, orderId);
  }

  async findById(
    city: City,
    id: number,
    orderId: string,
  ): Promise<Result<SnackOrderItemDto>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackOrderItem()
      .findById(id, orderId);
    return this.mapResult(result, toSnackOrderItemDto);
  }

  async findAll(city: City): Promise<Result<SnackOrderItemDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackOrderItem()
      .findAll();
    return this.mapResult(result, (items) => items.map(toSnackOrderItemDto));
  }

  async findByOrderId(
    city: City,
    orderId: string,
  ): Promise<Result<SnackOrderItemDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackOrderItem()
      .findByOrderId(orderId);
    return this.mapResult(result, (items) => items.map(toSnackOrderItemDto));
  }

  async findBySnackId(
    city: City,
    snackId: string,
  ): Promise<Result<SnackOrderItemDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackOrderItem()
      .findBySnackId(snackId);
    return this.mapResult(result, (items) => items.map(toSnackOrderItemDto));
  }

  async findByMultiplexId(
    city: City,
    multiplexId: string,
  ): Promise<Result<SnackOrderItemDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackOrderItem()
      .findByMultiplexId(multiplexId);
    return this.mapResult(result, (items) => items.map(toSnackOrderItemDto));
  }
}
