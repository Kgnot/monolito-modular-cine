import { Injectable, Inject, Logger } from "@nestjs/common";
import { Result } from "@shared/utils/Result";
import { DeleteSeatCommand } from "./command/DeleteSeat.command";
import { TypeOrmUnitOfWork } from "../../utils/unit-of-work";
import type { EventBus } from "@shared/domain/EventBus";

@Injectable()
export class DeleteSeatUseCase {
    private readonly logger = new Logger(DeleteSeatUseCase.name);
    constructor(
        private readonly unitOfWork: TypeOrmUnitOfWork,
        @Inject("EVENT_BUS") private eventBus: EventBus
    ) { }

    async execute(cmd: DeleteSeatCommand): Promise<Result<void>> {
        try {
            this.logger.log(`Deleting seat ${cmd.column}${cmd.row} from auditorium ${cmd.auditoriumId}`);
            
            await this.unitOfWork.execute(cmd.city, async (factory) => {
                const seatRepo = factory.seatRepository();
                const res = await seatRepo.delete(cmd.auditoriumId, cmd.column, cmd.row);
                if (res.isError()) return Result.error(res.getError());
                
                this.logger.log(`Seat deleted successfully`);
                await this.eventBus.publish([]);
                return Result.ok(undefined);
            });
            return Result.ok(undefined);
        } catch (err) {
            this.logger.error(`Error deleting seat: ${err}`);
            return Result.error(err as Error);
        }
    }
}
