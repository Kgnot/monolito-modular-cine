import { Inject, Injectable, Logger } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { GetAuditoriumsByBranchCommand } from "./command/GetAuditoriumsByBranch.command";
import { GEO_REPOSITORY_FACTORY_TOKEN, type GeoRepositoryFactory } from "../port/out/GeoRepositoryFactory";

@Injectable()
export class GetAuditoriumsByBranchUseCase {
    private readonly logger = new Logger(GetAuditoriumsByBranchUseCase.name);
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN) private readonly geoFactory: GeoRepositoryFactory
    ) { }

    async execute(cmd: GetAuditoriumsByBranchCommand): Promise<Result<any>> {
        try {
            this.logger.log(`Fetching auditoriums for branch ${cmd.branchId}`);
            const factory = this.geoFactory.forCity(cmd.city);
            const auditoriumRepo = factory.auditoriumRepository();
            const result = await auditoriumRepo.findByBranch(cmd.branchId);
            this.logger.log(`Retrieved auditoriums successfully`);
            return result;
        } catch (err) {
            this.logger.error(`Error fetching auditoriums for branch ${cmd.branchId}: ${err}`);
            return Result.error(new Error("Error fetching auditoriums"));
        }
    }
}
