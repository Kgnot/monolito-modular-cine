import { Injectable } from '@nestjs/common';
import {
  CityRepositoryFactory,
  GeoRepositoryFactory,
} from '@modules/ticket_office/repository/factory/geo-city-repository.factory';
import { City } from '@database/region';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { CityRepositoryFactoryImpl } from '@modules/ticket_office/repository/factory/city-repository.factory.impl';

@Injectable()
export class GeoRepositoryFactoryImpl implements GeoRepositoryFactory {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  forCity(city: City): CityRepositoryFactory {
    return new CityRepositoryFactoryImpl(this.geoDataSource, city);
  }
}
