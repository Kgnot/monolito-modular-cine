import { InventoryMovementEntity } from "../../entity/InventoryMovement.entity";
import { Result } from "@/shared/utils/Result";

export interface InventoryMovementRepository {
  findByInventory(inventoryId: string): Promise<Result<InventoryMovementEntity[]>>;
  save(movement: InventoryMovementEntity): Promise<Result<InventoryMovementEntity>>;
}