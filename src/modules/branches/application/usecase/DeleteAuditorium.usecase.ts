import { Injectable, Logger, Inject } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { DeleteAuditoriumCommand } from "./command/DeleteAuditorium.command";
import { TypeOrmUnitOfWork } from "../../utils/unit-of-work";
import type { EventBus } from "@shared/domain/EventBus";

@Injectable()
export class DeleteAuditoriumUseCase {
    private readonly logger = new Logger(DeleteAuditoriumUseCase.name);
    constructor(
        private readonly unitOfWork: TypeOrmUnitOfWork,
        @Inject("EVENT_BUS") private eventBus: EventBus
    ) { }

    async execute(cmd: DeleteAuditoriumCommand): Promise<Result<void>> {
        try {
            this.logger.log(`Deleting auditorium ${cmd.auditoriumId}`);
            
            await this.unitOfWork.execute(cmd.city, async (factory) => {
                const auditoriumRepo = factory.auditoriumRepository();
                const res = await auditoriumRepo.delete(cmd.auditoriumId);
                if (res.isError()) return Result.error(res.getError());
                
                this.logger.log(`Auditorium deleted successfully`);
                await this.eventBus.publish([]);
                return Result.ok(undefined);
            });
            return Result.ok(undefined);
        } catch (err) {
            this.logger.error(`Error deleting auditorium: ${err}`);
            return Result.error(err as Error);
        }
    }
}
