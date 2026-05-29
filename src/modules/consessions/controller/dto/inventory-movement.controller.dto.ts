import type { InventoryMovementDto } from "../../service/dto/inventory-movement.dto";

export type InventoryMovementRequestDto = {
    inventoryId: string;
    typeId: number;
    quantity: number;
};

export type InventoryMovementFindQueryDto = {
    inventoryId?: string;
    typeId?: string;
    multiplexId?: string;
};

export type InventoryMovementResponseDto = {
    id: string;
    inventoryId: string;
    typeId: number;
    quantity: number;
    createdAt: string;
};

export function toInventoryMovementResponseDto(
    movement: InventoryMovementDto,
): InventoryMovementResponseDto {
    return {
        id: movement.id,
        inventoryId: movement.inventoryId,
        typeId: movement.typeId,
        quantity: movement.quantity,
        createdAt: movement.createdAt,
    };
}