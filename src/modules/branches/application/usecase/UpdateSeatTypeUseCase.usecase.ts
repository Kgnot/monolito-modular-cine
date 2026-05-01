import { Inject, Injectable, Logger } from "@nestjs/common";
import type { EventBus } from "@shared/domain/EventBus";
import { Result } from "@shared/utils/Result";
import { UpdateSeatTypeCommand } from "./command/UpdateSeatType.command";
import type { GeoRepositoryFactory } from "../port/out/GeoRepositoryFactory";
import { TypeOrmUnitOfWork } from "../../utils/unit-of-work";
import { Multiplex } from "../../domain/Multiplex";

@Injectable()
export class UpdateSeatTypeUseCase {

    private readonly logger = new Logger(UpdateSeatTypeUseCase.name);

    public constructor(
        @Inject("EVENT_BUS") private eventBus: EventBus,
        @Inject() private unitOfWork: TypeOrmUnitOfWork
    ) { }
    async execute(cmd: UpdateSeatTypeCommand): Promise<Result<void>> {
        try {
            const result = await this.unitOfWork.execute(cmd.city, async (factory) => {
                //get auditorium repository
                const auditoriumRepository = factory.auditoriumRepository();
                const audotoriumResult = await auditoriumRepository.findById(cmd.auditoriumId);
                if (audotoriumResult.isError()) {
                    return Result.error(audotoriumResult.getError());
                }
                //get auditorium, update seat type and save
                const auditorium = audotoriumResult.getValue();
                const updateResult = auditorium.updateSeatType(cmd.seatLocation.column, cmd.seatLocation.row, cmd.type);
                if (updateResult.isError()) {
                    return Result.error(updateResult.getError());
                }
                // save the updated auditorium
                const saveResult = await auditoriumRepository.save(auditorium);
                if (saveResult.isError()) {
                    return Result.error(saveResult.getError());
                }
                // publish events
                const events = auditorium.pullDomainEvents();
                await this.eventBus.publish(events);
                return Result.ok(undefined);
            });
        } catch (err) {
            this.logger.error(`Error updating seat type for auditorium with id: ${cmd.auditoriumId} in city: ${cmd.city}`, err);
            return Result.error(new Error("Error updating seat type"));
        }
        return Result.ok(undefined);
    }

}