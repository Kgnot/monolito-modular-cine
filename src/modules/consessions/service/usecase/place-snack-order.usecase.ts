import { Injectable } from "@nestjs/common";
import { City } from "@database/region";
import { Result } from "@shared/utils/Result";
import { TypeOrmUnitWork } from "../../utils/unit-of-work";
import { SnackOrderEntity } from "../../persistence/entity/SnackOrder.entity";
import { SnackOrderItemEntity } from "../../persistence/entity/SnackOrderItem.entity";
import { InventoryMovementEntity } from "../../persistence/entity/InventoryMovement.entity";

export type PlaceSnackOrderItem = {
    snackId: string;
    multiplexId: string;
    quantity: number;
};

export type PlaceSnackOrderCommand = {
    city: City;
    statusId: number;
    outMovementTypeId: number;
    items: PlaceSnackOrderItem[];
};

export type PlaceSnackOrderResult = {
    orderId: string;
    total: string;
};

@Injectable()
export class PlaceSnackOrderUseCase {
    constructor(private readonly unitOfWork: TypeOrmUnitWork) { }

    async execute(command: PlaceSnackOrderCommand): Promise<Result<PlaceSnackOrderResult>> {
        try {
            if (command.items.length === 0) {
                return Result.error(new Error("Order must include at least one snack item"));
            }

            const result = await this.unitOfWork.execute(command.city, async (factory) => {
                const snackRepo = factory.snack();
                const inventoryRepo = factory.snackInventory();
                const movementTypeRepo = factory.inventoryMovementType();
                const movementRepo = factory.inventoryMovement();
                const orderRepo = factory.snackOrder();
                const itemRepo = factory.snackOrderItem();

                const movementTypeResult = await movementTypeRepo.findById(command.outMovementTypeId);
                if (movementTypeResult.isError()) {
                    throw movementTypeResult.getError();
                }

                const order = new SnackOrderEntity();
                order.status_id = command.statusId;

                const savedOrderResult = await orderRepo.save(order);
                if (savedOrderResult.isError()) {
                    throw savedOrderResult.getError();
                }

                const savedOrder = savedOrderResult.getValue();
                let total = 0;
                let lineId = 1;

                for (const current of command.items) {
                    if (current.quantity <= 0) {
                        throw new Error("All item quantities must be greater than zero");
                    }

                    const snackResult = await snackRepo.findById(current.snackId);
                    if (snackResult.isError()) {
                        throw snackResult.getError();
                    }

                    const snack = snackResult.getValue();
                    const inventoriesResult = await inventoryRepo.findBySnack(current.snackId);
                    if (inventoriesResult.isError()) {
                        throw inventoriesResult.getError();
                    }

                    const inventory = inventoriesResult
                        .getValue()
                        .find((x) => x.multiplex_id === current.multiplexId);

                    if (!inventory) {
                        throw new Error(`Inventory not found for snack ${current.snackId} in multiplex ${current.multiplexId}`);
                    }

                    const currentStock = inventory.stock ?? 0;
                    if (currentStock < current.quantity) {
                        throw new Error(`Insufficient stock for snack ${current.snackId}`);
                    }

                    inventory.stock = currentStock - current.quantity;
                    const updatedInventoryResult = await inventoryRepo.save(inventory);
                    if (updatedInventoryResult.isError()) {
                        throw updatedInventoryResult.getError();
                    }

                    const item = new SnackOrderItemEntity();
                    item.id = lineId++;
                    item.order_id = savedOrder.id;
                    item.snack_id = current.snackId;
                    item.quantity = current.quantity;
                    item.unit_price = snack.base_price;

                    const savedItemResult = await itemRepo.save(item);
                    if (savedItemResult.isError()) {
                        throw savedItemResult.getError();
                    }

                    const movement = new InventoryMovementEntity();
                    movement.inventory_id = inventory.id;
                    movement.type_id = command.outMovementTypeId;
                    movement.quantity = current.quantity * -1;

                    const savedMovementResult = await movementRepo.save(movement);
                    if (savedMovementResult.isError()) {
                        throw savedMovementResult.getError();
                    }

                    total += Number(snack.base_price) * current.quantity;
                }

                return {
                    orderId: savedOrder.id,
                    total: total.toFixed(2),
                };
            });

            return Result.ok(result);
        } catch (error) {
            return Result.error(error as Error);
        }
    }
}