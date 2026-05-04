import { City } from '@database/region';
import { Result } from '@shared/utils/Result';

export const SAGA_CONCESSIONS_PORT = Symbol('SAGA_CONCESSIONS_PORT');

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

export interface ConcessionsPort {
  cancelOrder(orderId: string, city: City): Promise<void>;

  createOrder(
    city: City,
    multiplexId: string,
    statusId: number,
    items: PlaceSnackOrderItem[],
  ): Promise<Result<PlaceSnackOrderResult>>;
}