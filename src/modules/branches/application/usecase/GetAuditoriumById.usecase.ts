import { Injectable, Inject, Logger } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { Auditorium } from "@/modules/branches/domain/Auditorium";
import { GetAuditoriumByIdCommand } from "./command/GetAuditoriumById.command";
import { GEO_REPOSITORY_FACTORY_TOKEN, type GeoRepositoryFactory } from "../port/out/GeoRepositoryFactory";

@Injectable()
export class GetAuditoriumByIdUseCase {
  private readonly logger = new Logger(GetAuditoriumByIdUseCase.name);

  constructor(
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory
  ) {}

  async execute(cmd: GetAuditoriumByIdCommand): Promise<Result<Auditorium>> {
    try {
      this.logger.log(`Fetching auditorium ${cmd.auditoriumId} for city ${cmd.city}`);
      const factory = this.geoFactory.forCity(cmd.city);
      const auditoriumRepo = factory.auditoriumRepository();
      const result = await auditoriumRepo.findById(cmd.auditoriumId);
      this.logger.log(`Retrieved auditorium successfully`);
      return result;
    } catch (err) {
      this.logger.error(`Error fetching auditorium ${cmd.auditoriumId}: ${err}`);
      return Result.error(new Error("Error fetching auditorium"));
    }
  }
}
