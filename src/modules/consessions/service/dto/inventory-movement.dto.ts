import { InventoryMovementEntity } from '../../persistence/entity/InventoryMovement.entity';

export type InventoryMovementDto = {
  id: string;
  inventoryId: string;
  typeId: number;
  quantity: number;
  createdAt: string;
};

export type SaveInventoryMovementDto = {
  inventoryId: string;
  typeId: number;
  quantity: number;
};

export function toInventoryMovementDto(
  entity: InventoryMovementEntity,
): InventoryMovementDto {
  return {
    id: entity.id,
    inventoryId: entity.inventory_id,
    typeId: entity.type_id,
    quantity: entity.quantity,
    createdAt: entity.created_at.toISOString(),
  };
}

export function toInventoryMovementEntity(
  dto: SaveInventoryMovementDto,
): InventoryMovementEntity {
  const entity = new InventoryMovementEntity();
  entity.inventory_id = dto.inventoryId;
  entity.type_id = dto.typeId;
  entity.quantity = dto.quantity;
  return entity;
}
