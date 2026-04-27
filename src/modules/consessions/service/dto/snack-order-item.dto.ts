import { SnackOrderItemEntity } from '../../persistence/entity/SnackOrderItem.entity';

export type SnackOrderItemDto = {
  id: number;
  orderId: string;
  snackId: string;
  inventoryId: string;
  quantity: number | null;
  unitPrice: string | null;
};

export type SaveSnackOrderItemDto = {
  id: number;
  orderId: string;
  snackId: string;
  inventoryId: string;
  quantity: number | null;
  unitPrice: string | null;
};

export function toSnackOrderItemDto(
  entity: SnackOrderItemEntity,
): SnackOrderItemDto {
  return {
    id: entity.id,
    orderId: entity.order_id,
    snackId: entity.snack_id,
    inventoryId: entity.inventory_id,
    quantity: entity.quantity,
    unitPrice: entity.unit_price,
  };
}

export function toSnackOrderItemEntity(
  dto: SaveSnackOrderItemDto,
): SnackOrderItemEntity {
  const entity = new SnackOrderItemEntity();
  entity.id = dto.id;
  entity.order_id = dto.orderId;
  entity.snack_id = dto.snackId;
  entity.inventory_id = dto.inventoryId;
  entity.quantity = dto.quantity;
  entity.unit_price = dto.unitPrice;
  return entity;
}
