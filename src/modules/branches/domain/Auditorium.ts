import { Result } from "@shared/utils/Result";
import { Seat } from "./Seat";
import { AuditoriumState, AuditoriumStateMachine } from "./vo/AuditoriumState";

export class Auditorium {

    private constructor(
        public serial: number,
        public capacity: number,
        public state: AuditoriumState,
        public seats: Seat[]
    ) {
    }

    public static create(serial: number, capacity: number): Auditorium {
        return new Auditorium(serial, capacity, AuditoriumState.ACTIVE, []);
    }

    public static createWithLayout(
        serial: number,
        layout: Record<string, number>
    ): Result<Auditorium> {
        const capacity = layout ? Object.values(layout).reduce((a, b) => a + b, 0) : 0;
        const auditorium = this.create(serial, capacity);

        for (const row in layout) {
            const seatCount = layout[row];
            for (let col = 1; col <= seatCount; col++) {
                const addResult = auditorium.addSeat(col, row);
                if (addResult.isError()) {
                    return Result.error(addResult.getError());
                }
            }
        }
        return Result.ok(auditorium);
    }

    public addSeat(col: number, row: string): Result<void> {
        if (this.capacity - this.seats.length <= 0) {
            return Result.error(new Error("Auditorium capacity reached"));
        }
        const seatResult = Seat.create(col, row);
        if (seatResult.isError()) {
            return Result.error(seatResult.getError());
        }
        const seat = seatResult.getValue();
        const exists = this.seats.find(
            s => s.column === seat.column && s.row === seat.row
        );
        if (exists) {
            return Result.error(new Error("Seat already exists"));
        }
        this.seats.push(seat);
        return Result.ok(undefined);
    }
    public setMaintenance(): Result<void> {
        return this.changeState(AuditoriumState.MAINTENANCE);
    }

    public activate(): Result<void> {
        return this.changeState(AuditoriumState.ACTIVE);
    }

    public close(): Result<void> {
        return this.changeState(AuditoriumState.CLOSED);
    }

    // private: 

    private changeState(newState: AuditoriumState): Result<void> {
        // Validate state transition
        if (!AuditoriumStateMachine.canTransition(this.state, newState)) {
            return Result.error(
                new Error(`Invalid state transition from ${this.state} to ${newState}`)
            );
        }
        this.state = newState;

        return Result.ok(undefined);
    }

}