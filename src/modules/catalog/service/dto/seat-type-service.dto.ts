export interface SeatTypeServiceDto {
  id: number;
  name: string;
  price: string;
  createdAt: Date;
  updatedAt: Date | null;
}


export interface CreateSeatTypeDto {
  name: string;
  price: string;
}