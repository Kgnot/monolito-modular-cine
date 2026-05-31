export interface CustomerDto {
  id: string;
  userId: string;
  isActive: boolean;
  createdAt: Date;
}

export interface CreateCustomerDto {
  userId: string;
  cityId: number;
}
