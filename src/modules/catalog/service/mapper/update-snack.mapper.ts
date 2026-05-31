import { Snack } from '@modules/catalog/persistence/entity';
import { SnackServiceDto } from '@modules/catalog/service/dto/snack-service.dto';

export class UpdateSnackMapper {
  static toDto(snack: Snack): SnackServiceDto {
    return {
      id: snack.id,
      name: snack.name,
      description: snack.description ?? null,
      basePrice: snack.basePrice,
      isActive: snack.isActive,
      categoryId: snack.categoryId,
      createdAt: snack.createdAt,
      updatedAt: snack.updatedAt ?? null,
    };
  }

  static toConcessionsSnack(snack: SnackServiceDto) {
    return {
      id: snack.id,
      name: snack.name,
      basePrice: snack.basePrice,
      category: String(snack.categoryId),
      imgUrl: null,
    };
  }
}