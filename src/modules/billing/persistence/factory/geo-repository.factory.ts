import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { CityRepositoryFactoryImpl } from './city-repository.factory';
import type { CityRepositoryFactory, GeoRepositoryFactory } from './geo-city-repository.factory';

@Injectable()
export class GeoRepositoryFactoryImpl implements GeoRepositoryFactory {

    constructor(private readonly geoDataSource: GeoDatasourceService) { }
    forCity(city: City): CityRepositoryFactory {
        return new CityRepositoryFactoryImpl(this.geoDataSource, city);
    }
}