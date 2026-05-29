import { Inject, Injectable } from '@nestjs/common';
import { City } from '@database/region';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../../persistence/repository/factory/geo-city-repository.factory';
import type { GeoRepositoryFactory } from '../../persistence/repository/factory/geo-city-repository.factory';
import { Result } from '@shared/utils/Result';
import {
  SaveSnackInventoryDto,
  SnackInventoryDto,
  toSnackInventoryDto,
  toSnackInventoryEntity,
} from '../dto/snack-inventory.dto';

// local inventory for each multiplex.
@Injectable()
export class SnackInventoryService {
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
    inventory: SaveSnackInventoryDto,
  ): Promise<Result<SnackInventoryDto>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackInventory()
      .save(toSnackInventoryEntity(inventory));
    return this.mapResult(result, toSnackInventoryDto);
  }

  deleteById(city: City, id: string) {
    return this.geoFactory.forCity(city).snackInventory().deleteById(id);
  }

  async findById(city: City, id: string): Promise<Result<SnackInventoryDto>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackInventory()
      .findById(id);
    return this.mapResult(result, toSnackInventoryDto);
  }

  async findAll(city: City): Promise<Result<SnackInventoryDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackInventory()
      .findAll();
    return this.mapResult(result, (inventories) =>
      inventories.map(toSnackInventoryDto),
    );
  }

  async findBySnack(
    city: City,
    snackId: string,
  ): Promise<Result<SnackInventoryDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackInventory()
      .findBySnack(snackId);
    return this.mapResult(result, (inventories) =>
      inventories.map(toSnackInventoryDto),
    );
  }

  async findByMultiplex(
    city: City,
    multiplexId: string,
  ): Promise<Result<SnackInventoryDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackInventory()
      .findByMultiplex(multiplexId);
    return this.mapResult(result, (inventories) =>
      inventories.map(toSnackInventoryDto),
    );
  }

  async findBySnackAndMultiplex(
    city: City,
    snackId: string,
    multiplexId: string,
  ): Promise<Result<SnackInventoryDto>> {
    const result = await this.geoFactory
      .forCity(city)
      .snackInventory()
      .findBySnackAndMultiplex(snackId, multiplexId);
    return this.mapResult(result, toSnackInventoryDto);
  }
}
