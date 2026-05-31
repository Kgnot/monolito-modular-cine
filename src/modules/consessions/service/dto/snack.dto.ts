import { SnackEntity } from '../../persistence/entity/Snack.entity';

export type SnackDto = {
  id: string;
  name: string;
  basePrice: string;
  category: string;
  imgUrl?: string | null;
};

export type SaveSnackDto = {
  id: string;
  name: string;
  basePrice: string;
  category: string;
  imgUrl?: string | null;
};

export function toSnackDto(entity: SnackEntity): SnackDto {
  return {
    id: entity.id,
    name: entity.name,
    basePrice: entity.base_price,
    category: entity.category,
    imgUrl: entity.img_url,
  };
}

export function toSnackEntity(dto: SaveSnackDto): SnackEntity {
  const entity = new SnackEntity();
  entity.id = dto.id;
  entity.name = dto.name;
  entity.base_price = dto.basePrice;
  entity.category = dto.category;
  entity.img_url = dto.imgUrl ?? null;
  return entity;
}
