import { GeoDatasourceService } from '@database/geo-datasource.service';
import { CityRepositoryFactory } from './geo-city-repository.factory';
import { City } from '@database/region';
import { Injectable } from '@nestjs/common';
import { SnackOrderRepository } from '../interface/SnackOrder.repository';
import { SnackOrderRepositoryImpl } from '../impl/snack-order.repository.impl';
import { SnackOrderItemRepository } from '../interface/SnackOrderItem.repository';
import { SnackOrderItemRepositoryImpl } from '../impl/snack-order-item.repository.impl';
import { SnackRepository } from '../interface/Snack.repository';
import { SnackRepositoryImpl } from '../impl/snack.repository.impl';
import { SnackInventoryRepository } from '../interface/snack-inventory.repository';
import { SnackInventoryRepositoryImpl } from '../impl/snack-inventory.repository.impl';
import { InventoryMovementRepository } from '../interface/inventory-movement.repository';
import { InventoryMovementRepositoryImpl } from '../impl/inventory-movement.repository';
import { InventoryMovementTypeRepository } from '../interface/inventory-movement-type.repository';
import { InventoryMovementTypeRepositoryImpl } from '../impl/inventory-movement-type.repository';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class CityRepositoryFactoryImpl implements CityRepositoryFactory {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private queryRunner?: QueryRunner,
  ) {}

  static async create(geoDataSource: GeoDatasourceService, city: City) {
    const qr = await geoDataSource.createQueryRunner(city);
    await qr.startTransaction();

    return new CityRepositoryFactoryImpl(geoDataSource, city, qr);
  }

  snackOrder(): SnackOrderRepository {
    return new SnackOrderRepositoryImpl(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );
  }

  snackOrderItem(): SnackOrderItemRepository {
    return new SnackOrderItemRepositoryImpl(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );
  }

  snack(): SnackRepository {
    return new SnackRepositoryImpl(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );
  }

  snackInventory(): SnackInventoryRepository {
    return new SnackInventoryRepositoryImpl(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );
  }

  inventoryMovement(): InventoryMovementRepository {
    return new InventoryMovementRepositoryImpl(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );
  }

  inventoryMovementType(): InventoryMovementTypeRepository {
    return new InventoryMovementTypeRepositoryImpl(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );
  }
}
