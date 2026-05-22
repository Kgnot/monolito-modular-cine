import { City } from '../../entity/city.entity';

export interface CityRepository {
  save(city: City): Promise<City>;
  delete(id: number): Promise<void>;
  findById(id: number): Promise<City | null>;
  findAll(): Promise<City[]>;
  findByNameAndCountry(name: string, country: string): Promise<City | null>;
  findByCountry(country: string): Promise<City[]>;
}

export const CITY_REPOSITORY_TOKEN = Symbol('CityRepository');

