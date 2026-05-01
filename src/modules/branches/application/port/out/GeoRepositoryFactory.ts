import { City } from "@database/region";
import { BranchRepository } from "./BranchRepository";
import { MultiplexRepository } from "./MultiplexRepository";
import { AuditoriumRepository } from "./AuditoriumRepository";

export interface CityRepositoryFactory {
    branchRepository(): BranchRepository;
    multiplexRepository(): MultiplexRepository;
    auditoriumRepository(): AuditoriumRepository;
    // createSeatRepository(): SeatRepository;
    // ...
}

export interface GeoRepositoryFactory {
    forCity(city: City): CityRepositoryFactory;
}

export const GEO_REPOSITORY_FACTORY_TOKEN = Symbol('GeoRepositoryFactory');