import { Inject, Injectable } from '@nestjs/common';
import { City } from '@database/region';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../../persistence/repository/factory/geo-city-repository.factory';
import type { GeoRepositoryFactory } from '../../persistence/repository/factory/geo-city-repository.factory';
import { Result } from '@shared/utils/Result';
import {
  InventoryMovementTypeDto,
  SaveInventoryMovementTypeDto,
  toInventoryMovementTypeDto,
  toInventoryMovementTypeEntity,
} from '../dto/inventory-movement-type.dto';

// this one only can be used for read.
// save and update only admin can do it.
@Injectable()
export class InventoryMovementTypeService {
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
    movementType: SaveInventoryMovementTypeDto,
  ): Promise<Result<InventoryMovementTypeDto>> {
    const result = await this.geoFactory
      .forCity(city)
      .inventoryMovementType()
      .save(toInventoryMovementTypeEntity(movementType));
    return this.mapResult(result, toInventoryMovementTypeDto);
  }

  deleteById(city: City, id: number) {
    return this.geoFactory.forCity(city).inventoryMovementType().deleteById(id);
  }

  async findById(
    city: City,
    id: number,
  ): Promise<Result<InventoryMovementTypeDto>> {
    const result = await this.geoFactory
      .forCity(city)
      .inventoryMovementType()
      .findById(id);
    return this.mapResult(result, toInventoryMovementTypeDto);
  }

  async findAll(city: City): Promise<Result<InventoryMovementTypeDto[]>> {
    const result = await this.geoFactory
      .forCity(city)
      .inventoryMovementType()
      .findAll();
    return this.mapResult(result, (movementTypes) =>
      movementTypes.map(toInventoryMovementTypeDto),
    );
  }

  async findByCode(
    city: City,
    code: string,
  ): Promise<Result<InventoryMovementTypeDto>> {
    const result = await this.geoFactory
      .forCity(city)
      .inventoryMovementType()
      .findByCode(code);
    return this.mapResult(result, toInventoryMovementTypeDto);
  }
}
