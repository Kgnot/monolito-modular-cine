export interface SnackOrderPort {
  cancelOrder(orderId: string): Promise<void>;
}