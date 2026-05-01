import { Injectable, Logger, Inject } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { DeleteMultiplexCommand } from "./command/DeleteMultiplex.command";
import { TypeOrmUnitOfWork } from "../../utils/unit-of-work";
import type { EventBus } from "@shared/domain/EventBus";

@Injectable()
export class DeleteMultiplexUseCase {
    private readonly logger = new Logger(DeleteMultiplexUseCase.name);
    constructor(
        private readonly unitOfWork: TypeOrmUnitOfWork,
        @Inject("EVENT_BUS") private eventBus: EventBus
    ) { }

    async execute(cmd: DeleteMultiplexCommand): Promise<Result<void>> {
        try {
            this.logger.log(`Deleting multiplex ${cmd.multiplexId}`);
            
            await this.unitOfWork.execute(cmd.city, async (factory) => {
                const multiplexRepo = factory.multiplexRepository();
                const res = await multiplexRepo.delete(cmd.multiplexId);
                if (res.isError()) return Result.error(res.getError());
                
                this.logger.log(`Multiplex deleted successfully`);
                await this.eventBus.publish([]);
                return Result.ok(undefined);
            });
            return Result.ok(undefined);
        } catch (err) {
            this.logger.error(`Error deleting multiplex: ${err}`);
            return Result.error(err as Error);
        }
    }
}
