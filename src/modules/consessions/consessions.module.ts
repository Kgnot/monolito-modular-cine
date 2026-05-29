import { Module } from '@nestjs/common';
import { DatabaseModule } from '@database/database.module';
import { GEO_REPOSITORY_FACTORY_TOKEN } from './persistence/repository/factory/geo-city-repository.factory';
import { GeoRepositoryFactoryImpl } from './persistence/repository/factory/GeoRepository.factory.impl';
import { TypeOrmUnitWork } from './utils/unit-of-work';
import { SnackOrderEntity } from './persistence/entity/SnackOrder.entity';
import { SnackOrderItemEntity } from './persistence/entity/SnackOrderItem.entity';
import { SnackEntity } from './persistence/entity/Snack.entity';
import { SnackInventoryEntity } from './persistence/entity/SnackInventory.entity';
import { InventoryMovementEntity } from './persistence/entity/InventoryMovement.entity';
import { InventoryMovementTypeEntity } from './persistence/entity/InventoryMovementType.entity';
import { SnackService } from './service/generic/snack.service';
import { SnackInventoryService } from './service/generic/snack-inventory.service';
import { InventoryMovementService } from './service/generic/inventory-movement.service';
import { InventoryMovementTypeService } from './service/generic/inventory-movement-type.service';
import { SnackOrderService } from './service/generic/snack-order.service';
import { SnackOrderItemService } from './service/generic/snack-order-item.service';
import { PlaceSnackOrderUseCase } from './service/usecase/place-snack-order.usecase';
import { CancelSnackOrderUseCase } from './service/usecase/cancel-snack-order.usecase';
import { SnackOrderStatusEntity } from './persistence/entity/SnackOrderStatus.entity';
import { SnackOrderController } from './controller/snack-order.controller';
import { SnackOrderItemController } from './controller/snack-order-item.controller';
import { InventoryMovementController } from './controller/inventory-movement.controller';
import { SnackController } from './controller/snack.controller';
import { ConcessionsImplApi } from './api/consessions-impl.api';
import { CONSESSIONS_PORT } from './api/consessions.token';

@Module({
  imports: [
    DatabaseModule.forFeature([
      SnackOrderEntity,
      SnackOrderItemEntity,
      SnackEntity,
      SnackInventoryEntity,
      InventoryMovementEntity,
      InventoryMovementTypeEntity,
      SnackOrderStatusEntity,
    ]),
  ],
  controllers: [
    SnackOrderController,
    SnackOrderItemController,
    InventoryMovementController,
    SnackController,
  ],
  providers: [
    TypeOrmUnitWork,
    {
      provide: GEO_REPOSITORY_FACTORY_TOKEN,
      useClass: GeoRepositoryFactoryImpl,
    },
    SnackService,
    SnackInventoryService,
    InventoryMovementService,
    InventoryMovementTypeService,
    SnackOrderService,
    SnackOrderItemService,
    PlaceSnackOrderUseCase,
    CancelSnackOrderUseCase,
    ConcessionsImplApi,
    {
      provide: CONSESSIONS_PORT,
      useClass: ConcessionsImplApi,
    },
  ],
  exports: [
    SnackService,
    SnackInventoryService,
    InventoryMovementService,
    InventoryMovementTypeService,
    SnackOrderService,
    SnackOrderItemService,
    PlaceSnackOrderUseCase,
    CancelSnackOrderUseCase,
    CONSESSIONS_PORT,
  ],
})
export class ConsessionsModule {}
