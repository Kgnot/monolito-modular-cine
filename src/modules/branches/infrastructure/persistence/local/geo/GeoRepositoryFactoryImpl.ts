import { CityRepositoryFactory, GeoRepositoryFactory } from "@/modules/branches/application/port/out/GeoRepositoryFactory";
import { GeoDatasourceService } from "@database/geo-datasource.service";
import { Injectable } from "@nestjs/common";
import { CityRepositoryFactoryImpl } from "./CityRepositoryFactoryImpl";
import { City } from "@database/region";

@Injectable()
export class GeoRepositoryFactoryImpl implements GeoRepositoryFactory {
    constructor(
        private readonly geoDataSource: GeoDatasourceService
    ) { }

    forCity(city: City): CityRepositoryFactory {
        return new CityRepositoryFactoryImpl(this.geoDataSource, city);
    }
}