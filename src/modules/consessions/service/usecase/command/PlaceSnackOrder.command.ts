import { City } from "@database/region";

export type PlaceSnackOrderItem = {
    snackId: string;
    quantity: number;
    inventoryId: string;
    unitPrice: string;
};

export type PlaceSnackOrderCommand = {
    city: City;
    multiplexId: string;
    statusId: number;
    items: PlaceSnackOrderItem[];
};

export type PlaceSnackOrderResult = {
    orderId: string;
    total: string;
};