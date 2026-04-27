import { Inject, Injectable } from '@nestjs/common';
import { City } from '@database/region';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../../persistence/repository/factory/geo-city-repository.factory';
import type { GeoRepositoryFactory } from '../../persistence/repository/factory/geo-city-repository.factory';
import { Result } from '@shared/utils/Result';
import {
  InventoryMovementDto,
  SaveInventoryMovementDto,
  toInventoryMovementDto,
  toInventoryMovementEntity,
} from '../dto/inventory-movement.dto';

// to manage inventory movements, like when a snack is added to inventory, or removed from inventory, etc.
@Injectable()
export class InventoryMovementService {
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
    movement: SaveInventoryMovementDto,
  ): Promise<Result<InventoryMovementDto>> {
    const result = await this.geoFactory
      .forCity(city)
      .inventoryMovement()
      .save(toInventoryMovementEntity(movement));
    return this.mapResult(result, toInventoryMovementDto);
  }

  deleteById(city: City, id: string) {
    return this.geoFactory.forCity(city).inventoryMovement().deleteById(id);
  }

  async findById(
    city: City,
    id: string,
  ): Promise<Result<InventoryMovementDto>> {
    const result = await this.geoFactory
      .forCity(city)
      .inventoryMovement()
      .findById(id);
    return this.mapResult(result, toInventoryMovementDto);
  }

  async findAll(city: City): Promise<Result<InventoryMovementDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .inventoryMovement()
      .findAll();
    return this.mapResult(result, (movements) =>
      movements.map(toInventoryMovementDto),
    );
  }

  async findByInventory(
    city: City,
    inventoryId: string,
  ): Promise<Result<InventoryMovementDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .inventoryMovement()
      .findByInventory(inventoryId);
    return this.mapResult(result, (movements) =>
      movements.map(toInventoryMovementDto),
    );
  }

  async findByType(
    city: City,
    typeId: number,
  ): Promise<Result<InventoryMovementDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .inventoryMovement()
      .findByType(typeId);
    return this.mapResult(result, (movements) =>
      movements.map(toInventoryMovementDto),
    );
  }

  async findByMultiplexId(
    city: City,
    multiplexId: string,
  ): Promise<Result<InventoryMovementDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .inventoryMovement()
      .findByMultiplexId(multiplexId);
    return this.mapResult(result, (movements) =>
      movements.map(toInventoryMovementDto),
    );
  }
}
