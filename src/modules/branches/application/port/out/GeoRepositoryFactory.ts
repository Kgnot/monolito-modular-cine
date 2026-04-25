import { City } from "@database/region";
import { BranchRepository } from "./BranchRepository";
import { MultiplexRepository } from "./MultiplexRepository";

export interface CityRepositoryFactory {
    createBranchRepository(): BranchRepository;
    createMultiplexRepository(): MultiplexRepository;
    // createAuditoriumRepository(): AuditoriumRepository;
    // createSeatRepository(): SeatRepository;
    // ...
}

export interface GeoRepositoryFactory {
    forCity(city: City): CityRepositoryFactory;
}

export const GEO_REPOSITORY_FACTORY_TOKEN = Symbol('GeoRepositoryFactory');