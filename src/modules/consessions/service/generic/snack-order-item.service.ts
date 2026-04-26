import { Inject, Injectable } from "@nestjs/common";
import { City } from "@database/region";
import { GEO_REPOSITORY_FACTORY_TOKEN } from "../../persistence/repository/factory/geo-city-repository.factory";
import type { GeoRepositoryFactory } from "../../persistence/repository/factory/geo-city-repository.factory";
import { SnackOrderItemEntity } from "../../persistence/entity/SnackOrderItem.entity";

@Injectable()
export class SnackOrderItemService {
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
        private readonly geoFactory: GeoRepositoryFactory,
    ) { }

    findByOrderId(city: City, orderId: string) {
        return this.geoFactory.forCity(city).snackOrderItem().findByOrderId(orderId);
    }

    save(city: City, item: SnackOrderItemEntity) {
        return this.geoFactory.forCity(city).snackOrderItem().save(item);
    }
}