export interface CreateSnackCommand {
  name: string;
  description?: string | null;
  basePrice: string;
  categoryId: number;
  isActive?: boolean;
}