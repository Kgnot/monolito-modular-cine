import { Inject, Injectable } from "@nestjs/common";
import { City } from "@database/region";
import { GEO_REPOSITORY_FACTORY_TOKEN } from "../../persistence/repository/factory/geo-city-repository.factory";
import type { GeoRepositoryFactory } from "../../persistence/repository/factory/geo-city-repository.factory";

// this one only can be used for read. 
// save and update only admin can do it.
@Injectable()
export class InventoryMovementTypeService {
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
        private readonly geoFactory: GeoRepositoryFactory,
    ) { }

    findById(city: City, id: number) {
        return this.geoFactory.forCity(city).inventoryMovementType().findById(id);
    }

    findAll(city: City) {
        return this.geoFactory.forCity(city).inventoryMovementType().findAll();
    }
}