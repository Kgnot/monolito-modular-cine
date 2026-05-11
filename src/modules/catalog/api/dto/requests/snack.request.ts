export class CreateSnackDto {
  name: string;
  description: string;
  basePrice: string;
  categoryId: string;
  isActive: boolean;
}

export class UpdateSnackDto {
  name?: string;
  description?: string;
  basePrice?: string;
  categoryId?: string;
  isActive?: boolean;
}
