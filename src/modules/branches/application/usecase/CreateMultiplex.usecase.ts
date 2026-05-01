import { Inject, Injectable, Logger } from "@nestjs/common";
import type { MultiplexRepository } from "../port/out/local/MultiplexRepository";
import type { EventBus } from "@shared/domain/EventBus";
import { CreateMultiplexCommand } from "./command/CreateMultiplex.command";
import { Multiplex } from "../../domain/Multiplex";
import { BranchId } from "../../domain/vo/BranchId";
import { Result } from "@shared/utils/Result";
import { GEO_REPOSITORY_FACTORY_TOKEN, type GeoRepositoryFactory } from "../port/out/GeoRepositoryFactory";

// here, Inject EventBus
@Injectable()
export class CreateMultiplexUseCase {
    private readonly logger = new Logger(CreateMultiplexUseCase.name);
    constructor(
        @Inject(GEO_REPOSITORY_FACTORY_TOKEN) private readonly geoFactory: GeoRepositoryFactory,
        @Inject("EVENT_BUS") private eventBus: EventBus
    ) { }


    async execute(cmd: CreateMultiplexCommand): Promise<Result<void>> {
        const repositoryFactory = this.geoFactory.forCity(cmd.city);
        const { branchId, name, capacity } = cmd;
        const branchIdVo = BranchId.hydrate(branchId);
        if (branchIdVo.isError()) {
            return Result.error(branchIdVo.getError());
        }
        const multiplex = Multiplex.create(branchIdVo.getValue(), name, capacity);
        //create repository
        const multiplexRepository = repositoryFactory.multiplexRepository();
        // save the multiplex
        await multiplexRepository.save(multiplex);
        this.logger.log(`Multiplex created with id: ${multiplex.id.value} and name: ${multiplex.name}`);
        // publish the events
        const events = multiplex.pullDomainEvents();
        await this.eventBus.publish(events);
        this.logger.log(`Published ${events.length} events for multiplex with id: ${multiplex.id.value}`);
        return Result.ok(undefined);
    }

}