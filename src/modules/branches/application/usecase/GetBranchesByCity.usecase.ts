import { Inject, Injectable, Logger } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { GEO_REPOSITORY_FACTORY_TOKEN, type GeoRepositoryFactory } from "../port/out/GeoRepositoryFactory";

@Injectable()
export class GetBranchesByCityUseCase {
    private readonly logger = new Logger(GetBranchesByCityUseCase.name);
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN) private readonly geoFactory: GeoRepositoryFactory
    ) { }

    async execute(city: string): Promise<Result<any>> {
        try {
            this.logger.log(`Fetching branches for city ${city}`);
            const factory = this.geoFactory.forCity(city as any);
            const branchRepo = factory.branchRepository();
            const result = await branchRepo.findAll();
            this.logger.log(`Retrieved branches successfully`);
            return result;
        } catch (err) {
            this.logger.error(`Error fetching branches for city ${city}: ${err}`);
            return Result.error(new Error("Error fetching branches"));
        }
    }
}
