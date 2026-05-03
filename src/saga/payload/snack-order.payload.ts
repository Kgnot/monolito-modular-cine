//concessions -> sale.snack.ordered
// concessions know saleId through Frontend
export interface SnackOrderedPayload {
  saleId: string;
  snackOrderId: string;
}