import { Inject, Injectable, Logger } from "@nestjs/common";
import type { MultiplexRepository } from "../port/in/MultiplexRepository";
import type { EventBus } from "@shared/domain/EventBus";
import { CreateMultiplexCommand } from "./command/CreateMultiplex.command";
import { Multiplex } from "../../domain/Multiplex";
import { EVENT_BUS } from "@shared/application/event-bus.token";

// here, Inject EventBus
@Injectable()
export class CreateMultiplexUseCase {
    private readonly logger = new Logger(CreateMultiplexUseCase.name);
    constructor(
        @Inject("MultiplexRepository") private multiplexRepository: MultiplexRepository,
        @Inject("EVENT_BUS") private eventBus: EventBus
    ) { }


    async execute(cmd: CreateMultiplexCommand): Promise<void> {
        const { name } = cmd;

        const multiplex = Multiplex.create(name);

        await this.multiplexRepository.save(multiplex);
        this.logger.log(`Multiplex created with id: ${multiplex.id.value} and name: ${multiplex.name}`);
        // publish the events
        const events = multiplex.pullDomainEvents();
        await this.eventBus.publish(events);
        this.logger.log(`Published ${events.length} events for multiplex with id: ${multiplex.id.value}`);
    }

}