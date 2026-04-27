import type { SnackOrderItemDto } from "../../service/dto/snack-order-item.dto";

export type SnackOrderItemRequestDto = {
    id: number;
    orderId: string;
    snackId: string;
    inventoryId: string;
    quantity: number | null;
    unitPrice: string | null;
};

export type SnackOrderItemFindQueryDto = {
    orderId?: string;
    snackId?: string;
    multiplexId?: string;
};

export type SnackOrderItemResponseDto = {
    id: number;
    orderId: string;
    snackId: string;
    inventoryId: string;
    quantity: number | null;
    unitPrice: string | null;
};

export function toSnackOrderItemResponseDto(
    item: SnackOrderItemDto,
): SnackOrderItemResponseDto {
    return {
        id: item.id,
        orderId: item.orderId,
        snackId: item.snackId,
        inventoryId: item.inventoryId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
    };
}