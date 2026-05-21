import { City } from '@database/region';

export interface CityRepositoryFactory {}

export interface GeoRepositoryFactory {
  forCity(city: City): CityRepositoryFactory;
}

export const GEO_REPOSITORY_FACTORY_TOKEN = Symbol('GeoRepositoryFactory');
