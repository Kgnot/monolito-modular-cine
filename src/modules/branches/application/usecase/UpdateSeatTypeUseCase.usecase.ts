import { Inject, Injectable, Logger } from "@nestjs/common";
import type { EventBus } from "@shared/domain/EventBus";
import { Result } from "@shared/utils/Result";
import { UpdateSeatTypeCommand } from "./command/UpdateSeatType.command";
import { TypeOrmUnitOfWork } from "../../utils/unit-of-work";

@Injectable()
export class UpdateSeatTypeUseCase {

    private readonly logger = new Logger(UpdateSeatTypeUseCase.name);

    public constructor(
        @Inject("EVENT_BUS") private eventBus: EventBus,
        @Inject() private unitOfWork: TypeOrmUnitOfWork
    ) { }
    async execute(cmd: UpdateSeatTypeCommand): Promise<Result<void>> {
        try {
            this.logger.log(`Updating seat type at (${cmd.seatLocation.column}, ${cmd.seatLocation.row}) to ${cmd.type} in auditorium ${cmd.auditoriumId}`);
            
            await this.unitOfWork.execute(cmd.city, async (factory) => {
                const auditoriumRepository = factory.auditoriumRepository();
                const seatRepository = factory.seatRepository();

                const audotoriumResult = await auditoriumRepository.findById(cmd.auditoriumId);
                if (audotoriumResult.isError()) {
                    return Result.error(audotoriumResult.getError());
                }
                // updatae seat type in the aggregate
                const auditorium = audotoriumResult.getValue();
                const updateResult = auditorium.updateSeatType(cmd.seatLocation.column, cmd.seatLocation.row, cmd.type);
                if (updateResult.isError()) {
                    return Result.error(updateResult.getError());
                }

                // get the updated seat from aggregate and persist it via SeatRepository
                const seatResult = auditorium.getSeat(cmd.seatLocation.column, cmd.seatLocation.row);
                if (seatResult.isError()) return Result.error(seatResult.getError());
                const seat = seatResult.getValue();

                const saveSeatResult = await seatRepository.save(seat, auditorium.id.value);
                if (saveSeatResult.isError()) return Result.error(saveSeatResult.getError());

                // save the updated auditorium (status/name/capacity changes)
                const saveResult = await auditoriumRepository.save(auditorium);
                if (saveResult.isError()) {
                    return Result.error(saveResult.getError());
                }

                // publish events
                const events = auditorium.pullDomainEvents();
                await this.eventBus.publish(events);
                this.logger.log(`Seat type updated successfully. Published ${events.length} events`);
                return Result.ok(undefined);
            });
            return Result.ok(undefined);
        } catch (err) {
            this.logger.error(`Error updating seat type for auditorium with id: ${cmd.auditoriumId} in city: ${cmd.city}: ${err}`);
            return Result.error(new Error("Error updating seat type"));
        }
    }

}