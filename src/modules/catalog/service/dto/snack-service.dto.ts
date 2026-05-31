export interface SnackServiceDto {
  id: string;
  name: string;
  description: string | null;
  basePrice: string;
  isActive: boolean;
  categoryId: number;
  createdAt: Date;
  updatedAt: Date | null;
}