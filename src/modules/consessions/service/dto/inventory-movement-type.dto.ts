import { InventoryMovementTypeEntity } from '../../persistence/entity/InventoryMovementType.entity';

export type InventoryMovementTypeDto = {
  id: number;
  code: string;
};

export type SaveInventoryMovementTypeDto = {
  id: number;
  code: string;
};

export function toInventoryMovementTypeDto(
  entity: InventoryMovementTypeEntity,
): InventoryMovementTypeDto {
  return {
    id: entity.id,
    code: entity.code,
  };
}

export function toInventoryMovementTypeEntity(
  dto: SaveInventoryMovementTypeDto,
): InventoryMovementTypeEntity {
  const entity = new InventoryMovementTypeEntity();
  entity.id = dto.id;
  entity.code = dto.code;
  return entity;
}
