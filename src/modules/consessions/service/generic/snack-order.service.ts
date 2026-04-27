import { Inject, Injectable } from "@nestjs/common";
import { City } from "@database/region";
import { GEO_REPOSITORY_FACTORY_TOKEN } from "../../persistence/repository/factory/geo-city-repository.factory";
import type { GeoRepositoryFactory } from "../../persistence/repository/factory/geo-city-repository.factory";
import { SnackOrderEntity } from "../../persistence/entity/SnackOrder.entity";

// snacks orders only reached by ticketers
@Injectable()
export class SnackOrderService {
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
        private readonly geoFactory: GeoRepositoryFactory,
    ) { }

    findById(city: City, id: string) {
        return this.geoFactory.forCity(city).snackOrder().findById(id);
    }

    findAll(city: City) {
        return this.geoFactory.forCity(city).snackOrder().findAll();
    }

    findByStatus(city: City, statusId: number) {
        return this.geoFactory.forCity(city).snackOrder().findByStatus(statusId);
    }

    save(city: City, order: SnackOrderEntity) {
        return this.geoFactory.forCity(city).snackOrder().save(order);
    }
}