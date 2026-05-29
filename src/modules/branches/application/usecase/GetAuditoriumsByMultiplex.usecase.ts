import { Inject, Injectable, Logger } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { GetAuditoriumsByMultiplexCommand } from "./command/GetAuditoriumsByMultiplex.command";
import { GEO_REPOSITORY_FACTORY_TOKEN, type GeoRepositoryFactory } from "../port/out/GeoRepositoryFactory";

@Injectable()
export class GetAuditoriumsByMultiplexUseCase {
    private readonly logger = new Logger(GetAuditoriumsByMultiplexUseCase.name);
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN) private readonly geoFactory: GeoRepositoryFactory
    ) { }

    async execute(cmd: GetAuditoriumsByMultiplexCommand): Promise<Result<any>> {
        try {
            this.logger.log(`Fetching auditoriums for multiplex ${cmd.multiplexId}`);
            const factory = this.geoFactory.forCity(cmd.city);
            const auditoriumRepo = factory.auditoriumRepository();
            const result = await auditoriumRepo.findByMultiplex(cmd.multiplexId);
            this.logger.log(`Retrieved auditoriums successfully`);
            return result;
        } catch (err) {
            this.logger.error(`Error fetching auditoriums for multiplex ${cmd.multiplexId}: ${err}`);
            return Result.error(new Error("Error fetching auditoriums"));
        }
    }
}
