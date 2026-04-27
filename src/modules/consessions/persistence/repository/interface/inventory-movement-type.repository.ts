import { InventoryMovementTypeEntity } from '../../entity/InventoryMovementType.entity';
import { Result } from '@/shared/utils/Result';

export interface InventoryMovementTypeRepository {
  save(
    type: InventoryMovementTypeEntity,
  ): Promise<Result<InventoryMovementTypeEntity>>;
  deleteById(id: number): Promise<Result<void>>;
  findById(id: number): Promise<Result<InventoryMovementTypeEntity>>;
  findAll(): Promise<Result<InventoryMovementTypeEntity[]>>;
  findByCode(code: string): Promise<Result<InventoryMovementTypeEntity>>;
}
