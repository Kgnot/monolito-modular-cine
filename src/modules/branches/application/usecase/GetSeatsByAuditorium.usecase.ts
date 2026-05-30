import { Inject, Injectable, Logger } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { GetSeatsByAuditoriumCommand } from "./command/GetSeatsByAuditorium.command";
import type { GeoRepositoryFactory, CityRepositoryFactory } from "../port/out/GeoRepositoryFactory";
import { GEO_REPOSITORY_FACTORY_TOKEN } from "../port/out/GeoRepositoryFactory";
import { Seat } from '@modules/branches/domain/Seat';

@Injectable()
export class GetSeatsByAuditoriumUseCase {
    private readonly logger = new Logger(GetSeatsByAuditoriumUseCase.name);
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN) private readonly geoFactory: GeoRepositoryFactory
    ) { }

    async execute(cmd: GetSeatsByAuditoriumCommand): Promise<Result<Seat[]>> {
        try {
            this.logger.log(`Fetching seats for auditorium ${cmd.auditoriumId}`);
            const factory = this.geoFactory.forCity(cmd.city);
            const seatRepo = factory.seatRepository();
            const result = await seatRepo.findByAuditorium(cmd.auditoriumId);
            this.logger.log(`Retrieved seats successfully`);
            return result;
        } catch (err) {
            this.logger.error(`Error fetching seats for auditorium ${cmd.auditoriumId}: ${err}`);
            return Result.error(new Error("Error fetching seats"));
        }
    }
}
