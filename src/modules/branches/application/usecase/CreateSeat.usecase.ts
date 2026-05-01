import { Injectable, Inject, Logger } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { CreateSeatCommand } from "./command/CreateSeat.command";
import { TypeOrmUnitOfWork } from "../../utils/unit-of-work";
import type { EventBus } from "@shared/domain/EventBus";
import { SeatType } from "@/modules/branches/domain/vo/SeatType";

@Injectable()
export class CreateSeatUseCase {
    private readonly logger = new Logger(CreateSeatUseCase.name);
    constructor(
        private readonly unitOfWork: TypeOrmUnitOfWork,
        @Inject("EVENT_BUS") private eventBus: EventBus
    ) { }

    async execute(cmd: CreateSeatCommand): Promise<Result<void>> {
        try {
            this.logger.log(`Creating seat ${cmd.column}${cmd.row} in auditorium ${cmd.auditoriumId}`);
            await this.unitOfWork.execute(cmd.city, async (factory) => {
                const auditoriumRepo = factory.auditoriumRepository();
                const seatRepo = factory.seatRepository();

                const audResult = await auditoriumRepo.findById(cmd.auditoriumId);
                if (audResult.isError()) return Result.error(audResult.getError());
                const auditorium = audResult.getValue();

                // add seat to aggregate
                const addRes = auditorium.addSeat(cmd.column, cmd.row);
                if (addRes.isError()) return Result.error(addRes.getError());

                const seatRes = auditorium.getSeat(cmd.column, cmd.row);
                if (seatRes.isError()) return Result.error(seatRes.getError());
                const seat = seatRes.getValue();

                // if type provided, update seat type
                if (cmd.type) {
                    const type = SeatType.rehydratate(cmd.type as any);
                    auditorium.updateSeatType(cmd.column, cmd.row, type);
                }

                const saveSeatRes = await seatRepo.save(seat, auditorium.id.value);
                if (saveSeatRes.isError()) return Result.error(saveSeatRes.getError());

                const saveAudRes = await auditoriumRepo.save(auditorium);
                if (saveAudRes.isError()) return Result.error(saveAudRes.getError());

                const events = auditorium.pullDomainEvents();
                await this.eventBus.publish(events);
                this.logger.log(`Seat created and published ${events.length} events`);
                return Result.ok(undefined);
            });
            return Result.ok(undefined);
        } catch (err) {
            this.logger.error(`Error creating seat: ${err}`);
            return Result.error(err as Error);
        }
    }
}
