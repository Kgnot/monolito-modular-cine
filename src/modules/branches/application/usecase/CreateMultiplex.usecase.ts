import { Inject, Injectable } from "@nestjs/common";
import type { MultiplexRepository } from "../port/in/MultiplexRepository";
import type { EventBus } from "@shared/domain/EventBus";
import { CreateMultiplexCommand } from "./command/CreateMultiplex.command";
import { Multiplex } from "../../domain/Multiplex";


@Injectable()
export class CreateMultiplexUseCase {

    constructor(
        @Inject("MultiplexRepository") private multiplexRepository: MultiplexRepository,
        @Inject("EventBus") private eventBus: EventBus
    ) { }


    async execute(cmd: CreateMultiplexCommand): Promise<void> {
        const { name } = cmd;

        const multiplex = Multiplex.create(name);

        await this.multiplexRepository.save(multiplex);

        // publish the events
        const events = multiplex.pullDomainEvents();
        this.eventBus.publish(events);
    }

}