import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { SagaCityRepositoryFactory } from './saga-city-repository.factory';
import { SagaCityRepositoryFactoryImpl } from './saga-city-repository.factory';

export interface SagaGeoRepositoryFactory {
  forCity(city: City): SagaCityRepositoryFactory;
}

@Injectable()
export class SagaGeoRepositoryFactoryImpl implements SagaGeoRepositoryFactory {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  forCity(city: City): SagaCityRepositoryFactory {
    return new SagaCityRepositoryFactoryImpl(this.geoDataSource, city);
  }
}

export const SAGA_GEO_REPOSITORY_FACTORY_TOKEN = Symbol('SagaGeoRepositoryFactory');
