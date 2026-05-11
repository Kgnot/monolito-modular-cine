export class CreateSnackDto {
  name: string;
  description?: string;
  basePrice: string;
  categoryId: string;
}

export class UpdateSnackDto {
  name?: string;
  description?: string;
  basePrice?: string;
  categoryId?: string;
  isActive?: boolean;
}

export class SnackResponseDto {
  id: string;
  name: string;
  description: string | null;
  basePrice: string;
  isActive: boolean;
  categoryId: string;
  category: {
    id: string;
    name: string;
  };
  createdAt: Date;
  updatedAt: Date;
}
