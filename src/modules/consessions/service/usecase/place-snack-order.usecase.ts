import { Injectable } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import { TypeOrmUnitWork } from '../../utils/unit-of-work';
import { SnackOrderEntity } from '../../persistence/entity/SnackOrder.entity';
import { SnackOrderItemEntity } from '../../persistence/entity/SnackOrderItem.entity';
import { InventoryMovementEntity } from '../../persistence/entity/InventoryMovement.entity';
import { PlaceSnackOrderCommand, PlaceSnackOrderResult } from './command/PlaceSnackOrder.command';
import { InventoryMovementTypeId } from './command/InventoryMovementTypeId.enum';

@Injectable()
export class PlaceSnackOrderUseCase {
  constructor(private readonly unitOfWork: TypeOrmUnitWork) {}

  async execute(command: PlaceSnackOrderCommand): Promise<Result<PlaceSnackOrderResult>> {
    if (command.items.length === 0) {
      return Result.error(new Error('Order must include at least one snack item'));
    }

    try {
      const result = await this.unitOfWork.execute(command.city, async (factory) => {
        const inventoryRepo    = factory.snackInventory();
        const movementRepo     = factory.inventoryMovement();
        const movementTypeRepo = factory.inventoryMovementType();
        const orderRepo        = factory.snackOrder();
        const itemRepo         = factory.snackOrderItem();

        const saleMovementTypeId = InventoryMovementTypeId.SALE;

        // Validate that the movement type exists
        const movementTypeResult = await movementTypeRepo.findById(saleMovementTypeId);
        if (movementTypeResult.isError()) throw movementTypeResult.getError();

        // Create and persist the order
        const order            = new SnackOrderEntity();
        order.status_id        = command.statusId;
        order.multiplex_id     = command.multiplexId;

        const savedOrderResult = await orderRepo.save(order);
        if (savedOrderResult.isError()) throw savedOrderResult.getError();

        const savedOrder = savedOrderResult.getValue();
        let total        = 0;
        let lineId       = 1;

        for (const item of command.items) {
          if (item.quantity <= 0) {
            throw new Error('All item quantities must be greater than zero');
          }

          // Fetch inventory using the id provided in the command
          const inventoryResult = await inventoryRepo.findById(item.inventoryId);
          if (inventoryResult.isError()) throw inventoryResult.getError();

          const inventory = inventoryResult.getValue();

          if (inventory.multiplex_id !== command.multiplexId) {
            throw new Error('All order items must belong to the same multiplex');
          }

          // Check stock availability
          const currentStock = inventory.stock ?? 0;
          if (currentStock < item.quantity) {
            throw new Error(`Insufficient stock for snack ${item.snackId}`);
          }

          // Deduct stock
          inventory.stock = currentStock - item.quantity;
          const updatedInventoryResult = await inventoryRepo.save(inventory);
          if (updatedInventoryResult.isError()) throw updatedInventoryResult.getError();

          // Persist order item
          const orderItem         = new SnackOrderItemEntity();
          orderItem.id            = lineId++;
          orderItem.order_id      = savedOrder.id;
          orderItem.snack_id      = item.snackId;
          orderItem.inventory_id  = inventory.id;
          orderItem.quantity      = item.quantity;
          orderItem.unit_price    = item.unitPrice;

          const savedItemResult = await itemRepo.save(orderItem);
          if (savedItemResult.isError()) throw savedItemResult.getError();

          // Register inventory movement
          const movement        = new InventoryMovementEntity();
          movement.inventory_id = inventory.id;
          movement.type_id      = saleMovementTypeId;
          movement.quantity     = item.quantity * -1;

          const savedMovementResult = await movementRepo.save(movement);
          if (savedMovementResult.isError()) throw savedMovementResult.getError();

          total += Number(item.unitPrice) * item.quantity;
        }

        return { orderId: savedOrder.id, total: total.toFixed(2) };
      });

      return Result.ok(result);
    } catch (error) {
      return Result.error(error as Error);
    }
  }
}