import { Inject, Injectable } from "@nestjs/common";
import { City } from "@database/region";
import { GEO_REPOSITORY_FACTORY_TOKEN } from "../../persistence/repository/factory/geo-city-repository.factory";
import type { GeoRepositoryFactory } from "../../persistence/repository/factory/geo-city-repository.factory";
import { InventoryMovementEntity } from "../../persistence/entity/InventoryMovement.entity";

// to manage inventory movements, like when a snack is added to inventory, or removed from inventory, etc.
@Injectable()
export class InventoryMovementService {
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
        private readonly geoFactory: GeoRepositoryFactory,
    ) { }

    findByInventory(city: City, inventoryId: string) {
        return this.geoFactory.forCity(city).inventoryMovement().findByInventory(inventoryId);
    }

    save(city: City, movement: InventoryMovementEntity) {
        return this.geoFactory.forCity(city).inventoryMovement().save(movement);
    }
}