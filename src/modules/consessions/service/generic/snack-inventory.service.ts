import { Inject, Injectable } from "@nestjs/common";
import { City } from "@database/region";
import { GEO_REPOSITORY_FACTORY_TOKEN } from "../../persistence/repository/factory/geo-city-repository.factory";
import type { GeoRepositoryFactory } from "../../persistence/repository/factory/geo-city-repository.factory";
import { SnackInventoryEntity } from "../../persistence/entity/SnackInventory.entity";

// local inventory for each multiplex.
@Injectable()
export class SnackInventoryService {
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
        private readonly geoFactory: GeoRepositoryFactory,
    ) { }

    findById(city: City, id: string) {
        return this.geoFactory.forCity(city).snackInventory().findById(id);
    }

    findBySnack(city: City, snackId: string) {
        return this.geoFactory.forCity(city).snackInventory().findBySnack(snackId);
    }

    save(city: City, inventory: SnackInventoryEntity) {
        return this.geoFactory.forCity(city).snackInventory().save(inventory);
    }
}