export class CreateSnackCategoryDto {
  name: string;
}

export class SnackCategoryResponseDto {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}
