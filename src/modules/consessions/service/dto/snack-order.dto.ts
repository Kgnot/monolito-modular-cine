import { SnackOrderEntity } from '../../persistence/entity/SnackOrder.entity';

export type SnackOrderDto = {
  id: string;
  statusId: number;
  multiplexId: string;
  createdAt: string;
};

export type SaveSnackOrderDto = {
  statusId: number;
  multiplexId: string;
};

export function toSnackOrderDto(entity: SnackOrderEntity): SnackOrderDto {
  return {
    id: entity.id,
    statusId: entity.status_id,
    multiplexId: entity.multiplex_id,
    createdAt: entity.created_at.toISOString(),
  };
}

export function toSnackOrderEntity(dto: SaveSnackOrderDto): SnackOrderEntity {
  const entity = new SnackOrderEntity();
  entity.status_id = dto.statusId;
  entity.multiplex_id = dto.multiplexId;
  return entity;
}
