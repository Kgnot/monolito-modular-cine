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
import { SeatType } from "./vo/SeatType";
import { AuditoriumCapacityException, AuditoriumStateException } from "./error/AuditoriumException";
import { SeatAlreadyExistsException, SeatNotFoundException } from "./error/SeatException";
import { MultiplexId } from "./vo/MultiplexId";
import { SeatId } from '@modules/branches/domain/vo/SeatId';

export type AuditoriumEvent =
    | AuditoriumCreated
    | AuditoriumStateChanged
    | AuditoriumRegistered;
export class Auditorium implements Aggregate {
    //max capcity
    private static MAX_COLUMN_CAPACITY_SEATS = 20;
    private static MAX_ROW_CAPACITY_SEATS = 26; // A-Z
    // domain events
    private _domainEvents: AuditoriumEvent[] = []; // this will hold the domain events related to the auditorium
    private constructor(
        public id: AuditoriumId,
        public multiplexId: MultiplexId,
        public name: string,
        public capacity: number,
        public state: AuditoriumState,
        public seats: Seat[]
    ) { }

    public static create(name: string, multiplexId: string, capacity: number): Result<Auditorium> {
        const id = AuditoriumId.create();
        if (capacity < 1 || capacity > (Auditorium.MAX_COLUMN_CAPACITY_SEATS * Auditorium.MAX_ROW_CAPACITY_SEATS)) {
            return Result.error(new AuditoriumCapacityException("Invalid auditorium capacity"));
        }
        const auditorium = new Auditorium(id, MultiplexId.rehydrate(multiplexId).getValue(), name, capacity, AuditoriumState.ACTIVE, []);
        const event: AuditoriumCreated = {
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: AuditoriumEventType.CREATED,
            payload: {
                auditoriumId: id.value,
                multiplexId: multiplexId,
                name,
                capacity
            },
        };
        auditorium.record(event);
        return Result.ok(auditorium);
    }

    public static createWithLayout(
        name: string,
        multiplexId: string,
        layout: Record<string, number>
    ): Result<Auditorium> {
        const capacity = Object.values(layout).reduce((a, b) => a + b, 0);
        //create auditorium
        const auditoriumResult = Auditorium.create(name, multiplexId, capacity);
        if (auditoriumResult.isError()) {
            return Result.error(auditoriumResult.getError());
        }
        // get value auditorium
        const auditorium = auditoriumResult.getValue();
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
            return Result.error(new AuditoriumCapacityException("Auditorium capacity reached"));
        }
        const searchPositionSeat = this.seats.find(s => s.column === col && s.row === row);
        if (searchPositionSeat) {
            return Result.error(new SeatAlreadyExistsException(col, row));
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
            return Result.error(new SeatAlreadyExistsException(col, row));
        }
        this.seats.push(seat);
        return Result.ok(undefined);
    }

    public updateSeatType(col: number, row: string, type: SeatType): Result<void> {
        //search seat by column and row
        const seatIndex = this.seats.findIndex(
            s => s.column === col && s.row === row
        );
        if (seatIndex === -1) {
            return Result.error(new Error("Seat not found"));
        }
        // update seat type
        const seat = this.seats[seatIndex];
        const updatedSeatResult = Seat.rehydrate(seat.seatId.value, seat.column, seat.row, type);
        if (updatedSeatResult.isError()) {
            return Result.error(updatedSeatResult.getError());
        }
        this.seats[seatIndex] = updatedSeatResult.getValue();
        return Result.ok(undefined);
    }

    public getSeat(column: number, row: string): Result<Seat> {
        const seat = this.seats.find(s => s.column === column && s.row === row);
        if (!seat) return Result.error(new SeatNotFoundException(column, row));
        return Result.ok(seat);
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
                new AuditoriumStateException(`Invalid state transition from ${this.state} to ${newState}`)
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

    // rehydrate from persistence
    public static rehydrate(params: {
        id: string;
        multiplexId: string;
        name: string;
        capacity: number;
        state: AuditoriumState;
        seats?: { column: number; row: string; type: SeatType }[];
    }): Result<Auditorium> {
        const idObj = new AuditoriumId(params.id);
        const seatsArr: Seat[] = [];
        if (params.seats) {
            for (const s of params.seats) {
                const seatResult = Seat.rehydrate(SeatId.create().value, s.column, s.row, s.type);
                if (seatResult.isError()) return Result.error(seatResult.getError());
                seatsArr.push(seatResult.getValue());
            }
        }
        const multiplexId = MultiplexId.rehydrate(params.multiplexId).getValue();
        const auditorium = new Auditorium(idObj, multiplexId, params.name, params.capacity, params.state, seatsArr);
        return Result.ok(auditorium);
    }

}