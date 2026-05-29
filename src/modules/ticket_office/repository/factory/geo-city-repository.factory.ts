import { TicketRepositoryImpl } from '@modules/ticket_office/repository/impl/ticket.repository.impl';
import { City } from '@database/region';

export interface CityRepositoryFactory {
  itemRepository(): TicketRepositoryImpl;
}

export interface GeoRepositoryFactory {
  forCity(city: City): CityRepositoryFactory;
}

export const GEO_REPOSITORY_FACTORY_TOKEN = Symbol('GEO_REPOSITORY_FACTORY_TOKEN');
