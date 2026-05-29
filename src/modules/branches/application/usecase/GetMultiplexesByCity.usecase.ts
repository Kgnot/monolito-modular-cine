import { Inject, Injectable, Logger } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { GEO_REPOSITORY_FACTORY_TOKEN, type GeoRepositoryFactory } from "../port/out/GeoRepositoryFactory";
import { City } from "@database/region";

export interface GetMultiplexesByCityCommand {
    city: City;
}

@Injectable()
export class GetMultiplexesByCityUseCase {
    private readonly logger = new Logger(GetMultiplexesByCityUseCase.name);
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN) private readonly geoFactory: GeoRepositoryFactory
    ) { }

    async execute(cmd: GetMultiplexesByCityCommand): Promise<Result<any>> {
        try {
            this.logger.log(`Fetching multiplexes for city ${cmd.city}`);
            const factory = this.geoFactory.forCity(cmd.city);
            const multiplexRepo = factory.multiplexRepository();
            const result = await multiplexRepo.findAll();
            this.logger.log(`Retrieved multiplexes successfully`);
            return result;
        } catch (err) {
            this.logger.error(`Error fetching multiplexes for city ${cmd.city}: ${err}`);
            return Result.error(new Error("Error fetching multiplexes"));
        }
    }
}
