import { Inject, Injectable, Logger } from "@nestjs/common";
import type { MultiplexRepository } from "../port/in/MultiplexRepository";
import type { EventBus } from "@shared/domain/EventBus";
import { CreateMultiplexCommand } from "./command/CreateMultiplex.command";
import { Multiplex } from "../../domain/Multiplex";
import { BranchId } from "../../domain/vo/BranchId";
import { Result } from "@shared/utils/Result";

// here, Inject EventBus
@Injectable()
export class CreateMultiplexUseCase {
    private readonly logger = new Logger(CreateMultiplexUseCase.name);
    constructor(
        @Inject("MultiplexRepository") private multiplexRepository: MultiplexRepository,
        @Inject("EVENT_BUS") private eventBus: EventBus
    ) { }


    async execute(cmd: CreateMultiplexCommand): Promise<Result<void>> {
        const { branchId, name } = cmd;
        const branchIdVo = BranchId.hydrate(branchId);
        if (branchIdVo.isError()) {
            this.logger.error(`Invalid branchId: ${branchId}`);
            return Result.error(branchIdVo.getError());
        }
        const multiplex = Multiplex.create(branchIdVo.getValue(), name);

        await this.multiplexRepository.save(multiplex);
        this.logger.log(`Multiplex created with id: ${multiplex.id.value} and name: ${multiplex.name}`);
        // publish the events
        const events = multiplex.pullDomainEvents();
        await this.eventBus.publish(events);
        this.logger.log(`Published ${events.length} events for multiplex with id: ${multiplex.id.value}`);
        return Result.ok(undefined);
    }

}