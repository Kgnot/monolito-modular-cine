import { SnackCategoryResponseDto } from './snackCategory.response';

export class SnackResponseDto {
  id: string;
  name: string;
  description: string;
  basePrice: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  category: SnackCategoryResponseDto;
}
