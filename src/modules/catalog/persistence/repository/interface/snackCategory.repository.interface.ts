import { SnackCategory } from '../../entity/snackCategory.entity';

export const SNACK_CATEGORY_REPOSITORY = Symbol('SNACK_CATEGORY_REPOSITORY');

export interface SnackCategoryRepository {
  save(snackCategory: SnackCategory): Promise<SnackCategory>;
  findById(id: string): Promise<SnackCategory | null>;
  findByName(name: string): Promise<SnackCategory | null>;
  findAll(): Promise<SnackCategory[]>;
  delete(id: string): Promise<void>;
}
