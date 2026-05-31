import { City } from '@database/region';
import { Result } from '@shared/utils/Result';

export type PlaceSnackOrderItem = {
  snackId: string;
  quantity: number;
  inventoryId: string;
  unitPrice: string;
};

export type PlaceSnackOrderResult = {
  orderId: string;
  total: string;
};

export interface SnackDto {
  id: string;
  name: string;
  basePrice: string;
  category: string;
  imgUrl?: string | null;
}

export interface ConcessionsPort {
  cancelOrder(orderId: string, city: City): Promise<void>;
  createOrder(
    city: City,
    multiplexId: string,
    statusId: number,
    items: PlaceSnackOrderItem[],
  ): Promise<Result<PlaceSnackOrderResult>>;
  createSnack(city: City, snack: SnackDto): Promise<void>;
  updateSnack(city: City, snack: SnackDto): Promise<void>;
  deleteSnack(city: City, snackId: string): Promise<void>;
}
