import { CreateSnackCategoryDto, SnackCategoryResponseDto } from '../../api/dto';

export const SNACK_CATEGORY_SERVICE = Symbol('SNACK_CATEGORY_SERVICE');

export interface SnackCategoryService {
  create(dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto>;
  findAll(): Promise<SnackCategoryResponseDto[]>;
  findById(id: string): Promise<SnackCategoryResponseDto>;
  update(id: string, dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto>;
  delete(id: string): Promise<void>;
}
