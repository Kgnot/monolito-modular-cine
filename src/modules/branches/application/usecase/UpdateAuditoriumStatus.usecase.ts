import { Inject, Injectable, Logger } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { UpdateAuditoriumStatusCommand } from "./command/UpdateAuditoriumStatus.command";
import { TypeOrmUnitOfWork } from "../../utils/unit-of-work";
import type { EventBus } from "@shared/domain/EventBus";

@Injectable()
export class UpdateAuditoriumStatusUseCase {
    private readonly logger = new Logger(UpdateAuditoriumStatusUseCase.name);
    constructor(
        private readonly unitOfWork: TypeOrmUnitOfWork,
        @Inject("EVENT_BUS") private eventBus: EventBus
    ) { }

    async execute(cmd: UpdateAuditoriumStatusCommand): Promise<Result<void>> {
        try {
            this.logger.log(`Updating auditorium ${cmd.auditoriumId} status to ${cmd.newState}`);
            
            await this.unitOfWork.execute(cmd.city, async (factory) => {
                const auditoriumRepository = factory.auditoriumRepository();
                const auditoriumResult = await auditoriumRepository.findById(cmd.auditoriumId);
                if (auditoriumResult.isError()) return Result.error(auditoriumResult.getError());

                const auditorium = auditoriumResult.getValue();
                
                switch (cmd.newState) {
                    case "MAINTENANCE":
                        auditorium.setMaintenance();
                        break;
                    case "ACTIVE":
                        auditorium.activate();
                        break;
                    case "CLOSED":
                        auditorium.close();
                        break;
                    default:
                        return Result.error(new Error("Invalid auditorium state"));
                }

                const saveResult = await auditoriumRepository.save(auditorium);
                if (saveResult.isError()) return Result.error(saveResult.getError());

                const events = auditorium.pullDomainEvents();
                await this.eventBus.publish(events);
                this.logger.log(`Published ${events.length} events for auditorium status update`);
                return Result.ok(undefined);
            });
            return Result.ok(undefined);
        } catch (err) {
            this.logger.error(`Error updating auditorium status: ${err}`);
            return Result.error(err as Error);
        }
    }
}
