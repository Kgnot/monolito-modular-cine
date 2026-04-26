import { Injectable } from "@nestjs/common";
import { CityRepositoryFactory, GeoRepositoryFactory } from "./geo-city-repository.factory";
import { GeoDatasourceService } from "@database/geo-datasource.service";
import { City } from "@database/region";
import { CityRepositoryFactoryImpl } from "./CityRepository.factory.impl";

@Injectable()
export class GeoRepositoryFactoryImpl implements GeoRepositoryFactory {
    constructor(
        private readonly geoDataSource: GeoDatasourceService
    ) { }

    forCity(city: City): CityRepositoryFactory {
        return new CityRepositoryFactoryImpl(this.geoDataSource, city);
    }
}