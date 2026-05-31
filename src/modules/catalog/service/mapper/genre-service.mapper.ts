import { GenreServiceDto } from '@modules/catalog/service/dto/genre-service.dto';
import { Genre } from '@modules/catalog/persistence/entity';

export class GenreServiceMapper {
  static toServiceDto(entity: Genre): GenreServiceDto {
    return {
      id: entity.id,
      name: entity.name,
      createdAt: entity.createdAt ?? new Date(0),
      updatedAt: entity.updatedAt ?? null,
    };
  }

  static toServiceDtoList(entities: Genre[]): GenreServiceDto[] {
    return entities.map((entity) => GenreServiceMapper.toServiceDto(entity));
  }
}