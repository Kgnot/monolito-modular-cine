import { InventoryMovementEntity } from '../../entity/InventoryMovement.entity';
import { Result } from '@/shared/utils/Result';

export interface InventoryMovementRepository {
  save(
    movement: InventoryMovementEntity,
  ): Promise<Result<InventoryMovementEntity>>;
  deleteById(id: string): Promise<Result<void>>;
  findById(id: string): Promise<Result<InventoryMovementEntity>>;
  findAll(): Promise<Result<InventoryMovementEntity[]>>;
  findByInventory(
    inventoryId: string,
  ): Promise<Result<InventoryMovementEntity[]>>;
  findByType(typeId: number): Promise<Result<InventoryMovementEntity[]>>;
  findByMultiplexId(
    multiplexId: string,
  ): Promise<Result<InventoryMovementEntity[]>>;
}
