import { Inject, Injectable, Logger } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { GEO_REPOSITORY_FACTORY_TOKEN, type GeoRepositoryFactory } from "../port/out/GeoRepositoryFactory";
import { GetMultiplexesByBranchCommand } from "./command/GetMultiplexesByBranch.command";

@Injectable()
export class GetMultiplexesByBranchUseCase {
    private readonly logger = new Logger(GetMultiplexesByBranchUseCase.name);
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN) private readonly geoFactory: GeoRepositoryFactory
    ) { }

    async execute(cmd: GetMultiplexesByBranchCommand): Promise<Result<any>> {
        try {
            this.logger.log(`Fetching multiplexes for branch ${cmd.branchId}`);
            const factory = this.geoFactory.forCity(cmd.city);
            const multiplexRepo = factory.multiplexRepository();
            const result = await multiplexRepo.findByBranch(cmd.branchId);
            this.logger.log(`Retrieved multiplexes successfully`);
            return result;
        } catch (err) {
            this.logger.error(`Error fetching multiplexes for branch ${cmd.branchId}: ${err}`);
            return Result.error(new Error("Error fetching multiplexes"));
        }
    }
}
