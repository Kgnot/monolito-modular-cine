import { SnackInventoryEntity } from '../../persistence/entity/SnackInventory.entity';

export type SnackInventoryDto = {
  id: string;
  multiplexId: string;
  snackId: string;
  stock: number | null;
};

export type SaveSnackInventoryDto = {
  id?: string;
  multiplexId: string;
  snackId: string;
  stock: number | null;
};

export function toSnackInventoryDto(
  entity: SnackInventoryEntity,
): SnackInventoryDto {
  return {
    id: entity.id,
    multiplexId: entity.multiplex_id,
    snackId: entity.snack_id,
    stock: entity.stock,
  };
}

export function toSnackInventoryEntity(
  dto: SaveSnackInventoryDto,
): SnackInventoryEntity {
  const entity = new SnackInventoryEntity();
  if (dto.id) {
    entity.id = dto.id;
  }
  entity.multiplex_id = dto.multiplexId;
  entity.snack_id = dto.snackId;
  entity.stock = dto.stock;
  return entity;
}
