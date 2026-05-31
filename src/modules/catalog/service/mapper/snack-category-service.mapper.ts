import { SnackCategory } from '@modules/catalog/persistence/entity';
import { SnackCategoryServiceDto } from '@modules/catalog/service/dto/snack-category-service.dto';

export class SnackCategoryServiceMapper {
  static toDto(category: SnackCategory): SnackCategoryServiceDto {
    return {
      id: category.id,
      name: category.name,
      createdAt: category.createdAt,
      updatedAt: category.updatedAt ?? null,
    };
  }
}