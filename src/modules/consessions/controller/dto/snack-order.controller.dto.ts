import type { City } from "@database/region";
import type { SnackOrderDto } from "../../service/dto/snack-order.dto";
import type {
    PlaceSnackOrderCommand,
    PlaceSnackOrderResult,
} from "../../service/usecase/command/PlaceSnackOrder.command";
import type {
    CancelSnackOrderCommand,
    CancelSnackOrderResult,
} from "../../service/usecase/cancel-snack-order.usecase";

export type PlaceSnackOrderItemRequestDto = {
    snackId: string;
    inventoryId: string;
    quantity: number;
    unitPrice: string;
};

export type PlaceSnackOrderRequestDto = {
    multiplexId: string;
    statusId: number;
    items: PlaceSnackOrderItemRequestDto[];
};

export type PlaceSnackOrderResponseDto = {
    orderId: string;
    total: string;
};

export type SnackOrderFindQueryDto = {
    statusId?: string;
    multiplexId?: string;
};

export type CancelSnackOrderRequestDto = {
    city: City;
    id: string;
};

export type CancelSnackOrderBodyDto = {
    id: string;
};

export type SnackOrderResponseDto = {
    id: string;
    statusId: number;
    multiplexId: string;
    createdAt: string;
};

export type CancelSnackOrderResponseDto = {
    id: string;
    statusId: number;
    canceled: boolean;
};

export function toPlaceSnackOrderCommand(
    city: City,
    body: PlaceSnackOrderRequestDto,
): PlaceSnackOrderCommand {
    return {
        city,
        multiplexId: body.multiplexId,
        statusId: body.statusId,
        items: body.items.map((item) => ({
            snackId: item.snackId,
            inventoryId: item.inventoryId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
        })),
    };
}

export function toPlaceSnackOrderResponseDto(
    result: PlaceSnackOrderResult,
): PlaceSnackOrderResponseDto {
    return {
        orderId: result.orderId,
        total: result.total,
    };
}

export function toCancelSnackOrderCommand(
    request: CancelSnackOrderRequestDto,
): CancelSnackOrderCommand {
    return {
        city: request.city,
        orderId: request.id,
    };
}

export function toSnackOrderResponseDto(
    order: SnackOrderDto,
): SnackOrderResponseDto {
    return {
        id: order.id,
        statusId: order.statusId,
        multiplexId: order.multiplexId,
        createdAt: order.createdAt,
    };
}

export function toCancelSnackOrderResponseDto(
    result: CancelSnackOrderResult,
): CancelSnackOrderResponseDto {
    return {
        id: result.orderId,
        statusId: result.statusId,
        canceled: result.canceled,
    };
}