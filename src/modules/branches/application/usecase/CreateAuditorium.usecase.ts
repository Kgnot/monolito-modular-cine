import { Injectable, Inject, Logger } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { CreateAuditoriumCommand } from "./command/CreateAuditorium.command";
import { TypeOrmUnitOfWork } from "../../utils/unit-of-work";
import type { EventBus } from "@shared/domain/EventBus";
import { Auditorium } from "@/modules/branches/domain/Auditorium";

@Injectable()
export class CreateAuditoriumUseCase {
    private readonly logger = new Logger(CreateAuditoriumUseCase.name);
    constructor(
        private readonly unitOfWork: TypeOrmUnitOfWork,
        @Inject("EVENT_BUS") private eventBus: EventBus
    ) { }

    async execute(cmd: CreateAuditoriumCommand): Promise<Result<void>> {
        try {
            this.logger.log(`Creating auditorium in multiplex ${cmd.multiplexId}`);
            await this.unitOfWork.execute(cmd.city, async (factory) => {
                const auditoriumRepo = factory.auditoriumRepository();
                const seatRepo = factory.seatRepository();

                let auditoriumResult;
                if (cmd.layout) {
                    auditoriumResult = Auditorium.createWithLayout(cmd.name, cmd.layout);
                } else {
                    auditoriumResult = Auditorium.create(cmd.name, cmd.capacity ?? 0);
                }
                if (auditoriumResult.isError()) return Result.error(auditoriumResult.getError());
                const auditorium = auditoriumResult.getValue();

                const saveResult = await auditoriumRepo.save(auditorium);
                if (saveResult.isError()) return Result.error(saveResult.getError());

                // persist seats if any
                for (const seat of auditorium['seats'] as any[]) {
                    const res = await seatRepo.save(seat, auditorium.id.value);
                    if (res.isError()) return Result.error(res.getError());
                }

                const events = auditorium.pullDomainEvents();
                await this.eventBus.publish(events);
                this.logger.log(`Created auditorium ${auditorium.id.value} and published ${events.length} events`);
                return Result.ok(undefined);
            });
            return Result.ok(undefined);
        } catch (err) {
            this.logger.error(`Error creating auditorium: ${err}`);
            return Result.error(err as Error);
        }
    }
}
