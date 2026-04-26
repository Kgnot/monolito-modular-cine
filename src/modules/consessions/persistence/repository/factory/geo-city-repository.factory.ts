import { City } from "@database/region";
import { SnackOrderRepository } from "../interface/SnackOrder.repository";
import { SnackOrderItemRepository } from "../interface/SnackOrderItem.repository";
import { SnackRepository } from "../interface/Snack.repository";
import { SnackInventoryRepository } from "../interface/snack-inventory.repository";
import { InventoryMovementRepository } from "../interface/inventory-movement.repository";
import { InventoryMovementTypeRepository } from "../interface/inventory-movement-type.repository";

export interface CityRepositoryFactory {
  snackOrder(): SnackOrderRepository;
  snackOrderItem(): SnackOrderItemRepository;
  snack(): SnackRepository;
  snackInventory(): SnackInventoryRepository;
  inventoryMovement(): InventoryMovementRepository;
  inventoryMovementType(): InventoryMovementTypeRepository;
}

export interface GeoRepositoryFactory {
    forCity(city: City): CityRepositoryFactory;
}

export const GEO_REPOSITORY_FACTORY_TOKEN = Symbol('GeoRepositoryFactory');