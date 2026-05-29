import { Injectable } from '@nestjs/common';
import {
  CityRepositoryFactory,
  GeoRepositoryFactory,
} from '@modules/hr/persistence/repository/factory/geo-city-repository.factory';
import { City } from '@database/region';
import { CityRepositoryFactoryImpl } from '@modules/hr/persistence/repository/factory/city-repository.factory';
import { GeoDatasourceService } from '@database/geo-datasource.service';

@Injectable()
export class GeoRepositoryFactoryImpl implements GeoRepositoryFactory {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  forCity(city: City): CityRepositoryFactory {
    return new CityRepositoryFactoryImpl(this.geoDataSource, city);
  }
}
