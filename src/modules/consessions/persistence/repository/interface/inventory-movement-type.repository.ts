import { InventoryMovementTypeEntity } from "../../entity/InventoryMovementType.entity";
import { Result } from "@/shared/utils/Result";

export interface InventoryMovementTypeRepository {
  findById(id: number): Promise<Result<InventoryMovementTypeEntity>>;
  findAll(): Promise<Result<InventoryMovementTypeEntity[]>>;
}