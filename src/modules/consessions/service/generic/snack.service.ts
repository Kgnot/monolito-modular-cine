import { Inject, Injectable } from "@nestjs/common";
import { City } from "@database/region";
import { GEO_REPOSITORY_FACTORY_TOKEN } from "../../persistence/repository/factory/geo-city-repository.factory";
import type { GeoRepositoryFactory } from "../../persistence/repository/factory/geo-city-repository.factory";


// this service is for generic operations on snacks, like find by id, find all, etc.
// save method only avaliable for api, or event from central db
@Injectable()
export class SnackService {
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
        private readonly geoFactory: GeoRepositoryFactory,
    ) { }

    findById(city: City, id: string) {
        return this.geoFactory.forCity(city).snack().findById(id);
    }

    findAll(city: City) {
        return this.geoFactory.forCity(city).snack().findAll();
    }

    findByCategory(city: City, category: string) {
        return this.geoFactory.forCity(city).snack().findByCategory(category);
    }
}