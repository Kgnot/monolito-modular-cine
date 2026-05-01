import { Inject, Injectable, Logger } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { UpdateMultiplexCapacityCommand } from "./command/UpdateMultiplexCapacity.command";
import { TypeOrmUnitOfWork } from "../../utils/unit-of-work";
import type { EventBus } from "@shared/domain/EventBus";

@Injectable()
export class UpdateMultiplexCapacityUseCase {
    private readonly logger = new Logger(UpdateMultiplexCapacityUseCase.name);
    constructor(
        private readonly unitOfWork: TypeOrmUnitOfWork,
        @Inject("EVENT_BUS") private eventBus: EventBus
    ) { }

    async execute(cmd: UpdateMultiplexCapacityCommand): Promise<Result<void>> {
        try {
            this.logger.log(`Updating multiplex ${cmd.multiplexId} capacity to ${cmd.capacity}`);
            
            await this.unitOfWork.execute(cmd.city, async (factory) => {
                const multiplexRepository = factory.multiplexRepository();
                const multiplexResult = await multiplexRepository.findById(cmd.multiplexId);
                if (multiplexResult.isError()) return Result.error(multiplexResult.getError());

                const multiplex = multiplexResult.getValue();
                multiplex.capacity = cmd.capacity;

                const saveResult = await multiplexRepository.save(multiplex);
                if (saveResult.isError()) return Result.error(saveResult.getError());

                const events = multiplex.pullDomainEvents();
                await this.eventBus.publish(events);
                this.logger.log(`Published ${events.length} events for multiplex capacity update`);
                return Result.ok(undefined);
            });
            return Result.ok(undefined);
        } catch (err) {
            this.logger.error(`Error updating multiplex capacity: ${err}`);
            return Result.error(err as Error);
        }
    }
}
