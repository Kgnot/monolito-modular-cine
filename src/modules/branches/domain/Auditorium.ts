import { Result } from "@shared/utils/Result";
import { Seat } from "./Seat";
import { AuditoriumState, AuditoriumStateMachine } from "./vo/AuditoriumState";
import { AuditoriumId } from "./vo/AuditoriumId";
import { Aggregate } from "./Aggregate";
import { AuditoriumCreated } from "./event/AuditoriumCreated.event";
import { AuditoriumStateChanged } from "./event";
import { AuditoriumEventType } from "./event/types/AuditoriumEvent.type";
import { AuditoriumRegistered } from "./event/AuditoriumRegistred.event";
import { DomainEvent } from "@shared/domain/domain.event";

export type AuditoriumEvent =
    | AuditoriumCreated
    | AuditoriumStateChanged
    | AuditoriumRegistered;
export class Auditorium implements Aggregate {

    private _domainEvents: AuditoriumEvent[] = []; // this will hold the domain events related to the auditorium
    private constructor(
        public id: AuditoriumId,
        public name: string,
        public capacity: number,
        public state: AuditoriumState,
        public seats: Seat[]
    ) { }

    public static create(name: string, capacity: number): Auditorium {
        const id = AuditoriumId.create();
        const auditorium = new Auditorium(id, name, capacity, AuditoriumState.ACTIVE, []);
        const event: AuditoriumCreated = {
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: AuditoriumEventType.CREATED,
            payload: {
                auditoriumId: id.value,
                name,
                capacity
            },
        };
        auditorium.record(event);
        return auditorium;
    }

    public static createWithLayout(
        name: string,
        layout: Record<string, number>
    ): Result<Auditorium> {
        const capacity = Object.values(layout).reduce((a, b) => a + b, 0);
        const auditorium = Auditorium.create(name, capacity);

        for (const row in layout) {
            for (let col = 1; col <= layout[row]; col++) {
                const result = auditorium.addSeat(col, row);
                if (result.isError()) return Result.error(result.getError());
            }
        }

        return Result.ok(auditorium);
    }
    // behaviour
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
        const previous = this.state;
        this.state = newState;
        const event: AuditoriumStateChanged = {
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: AuditoriumEventType.STATE_CHANGED,
            payload: {
                auditoriumId: this.id.value,
                previousState: previous,
                newState,
            },
        };
        this.record(event);
        return Result.ok(undefined);
    }

    // Agreggate: 
    private record(event: AuditoriumEvent): void {
        this._domainEvents.push(event);
    }

    pullDomainEvents(): DomainEvent[] {
        const copy = [...this._domainEvents];
        this._domainEvents = [];
        return copy;
    }

}