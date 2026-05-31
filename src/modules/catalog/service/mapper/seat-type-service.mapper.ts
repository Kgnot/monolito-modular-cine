import { SeatType } from '@modules/catalog/persistence/entity';
import { SeatTypeServiceDto } from '@modules/catalog/service/dto/seat-type-service.dto';

export class SeatTypeServiceMapper {
  static toServiceDto(entity: SeatType): SeatTypeServiceDto {
    return {
      id: entity.id,
      name: entity.name,
      price: entity.price,
      createdAt: entity.createdAt ?? new Date(0),
      updatedAt: entity.updatedAt ?? null,
    };
  }

  static toServiceDtoList(entities: SeatType[]): SeatTypeServiceDto[] {
    return entities.map((entity) => SeatTypeServiceMapper.toServiceDto(entity));
  }
}