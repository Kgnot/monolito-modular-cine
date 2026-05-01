import { City } from "@database/region";
import { BranchRepository } from "./local/BranchRepository";
import { MultiplexRepository } from "./local/MultiplexRepository";
import { AuditoriumRepository } from "./local/AuditoriumRepository";
import { SeatRepository } from "./local/SeatRepository";
import { SeatTypeRepository } from "./local/SeatTypeRepository";
import { AuditoriumStatusRepository } from "./local/AuditoriumStatusRepository";

export interface CityRepositoryFactory {
    branchRepository(): BranchRepository;
    multiplexRepository(): MultiplexRepository;
    auditoriumRepository(): AuditoriumRepository;
    seatRepository(): SeatRepository;
    seatTypeRepository(): SeatTypeRepository;
    auditoriumStatusRepository(): AuditoriumStatusRepository;
    // createSeatRepository(): SeatRepository;
    // ...
}

export interface GeoRepositoryFactory {
    forCity(city: City): CityRepositoryFactory;
}

export const GEO_REPOSITORY_FACTORY_TOKEN = Symbol('GeoRepositoryFactory');