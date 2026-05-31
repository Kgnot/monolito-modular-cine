export interface CustomerDto {
  id: string;
  userId: string;
  isActive: boolean;
  createdAt: Date;
  totalPointsAvailable: number;
}

export interface CreateCustomerDto {
  userId: string;
  cityId: number;
}
