import { Result } from "@shared/utils/Result";
import { DomainEvent } from "@shared/domain/domain.event";
import { MultiplexId } from "./vo/MultiplexId";
import { Auditorium } from "./Auditorium";
import { Aggregate } from "./Aggregate";
import { AuditoriumAdded, AuditoriumRemoved, AuditoriumStatusChanged, MultiplexCreated, MultiplexEventType } from "./event";

export type MultiplexEvent =
    | MultiplexCreated
    | AuditoriumAdded
    | AuditoriumRemoved
    | AuditoriumStatusChanged;

export class Multiplex implements Aggregate {

    public id: MultiplexId;
    public name: string;
    private auditoriums: Auditorium[];
    //events
    private _domainEvents: MultiplexEvent[]; // this will hold the domain events related to the branch

    private constructor(id: MultiplexId, name: string) {
        this.id = id;
        this.name = name;
        this.auditoriums = [];
        this._domainEvents = [];
    }

    public static create(name: string): Multiplex {
        const multiplex = new Multiplex(MultiplexId.create(), name);
        // modeling the event
        const event: MultiplexCreated = {
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: MultiplexEventType.CREATED,
            payload: {
                multiplexId: multiplex.id.value,
                name,
            },
        };
        multiplex.record(event);

        return multiplex;
    }

    public addAuditorium(auditorium: Auditorium): Result<void> {
        // assert if exist an auditorium with the same serial
        const exists = this.auditoriums.find(a => a.serial === auditorium.serial);
        if (exists) {
            return Result.error(new Error("Auditorium already exists"));
        }

        this.auditoriums.push(auditorium);
        // record the event
        this.record({
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: MultiplexEventType.AUDITORIUM_ADDED,
            payload: {
                multiplexId: this.id.value,
                auditoriumId: auditorium.serial.toString(),
                capacity: auditorium.capacity
            }
        });

        return Result.ok(undefined);
    }

    public addAuditoriumWithSeats(layout: Record<string, number>): Result<void> {
        const serial = this.auditoriums.length + 1; // simple way to generate a serial for the auditorium
        const auditoriumResult = Auditorium.createWithLayout(serial, layout); // create auditorium with the given layout
        if (auditoriumResult.isError()) {
            return Result.error(auditoriumResult.getError());
        }
        // create event
        const event: AuditoriumAdded = {
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: MultiplexEventType.AUDITORIUM_ADDED,
            payload: {
                multiplexId: this.id.value,
                auditoriumId: serial.toString(),
                capacity: auditoriumResult.getValue().capacity,
            },
        };
        this.record(event);

        return this.addAuditorium(auditoriumResult.getValue());
    }

    // To remove auditorium
    public removeAuditorium(serial: number): Result<void> {
        // assert the auditorium exists
        const index = serial - 1;
        if (this.auditoriums.length <= index || index < 0) {
            return Result.error(new Error("Auditorium not found"));
        }
        // remove the auditorium
        const auditorium = this.auditoriums[index];
        this.auditoriums.splice(index, 1);
        // record the event
        const event: AuditoriumRemoved = {
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: MultiplexEventType.AUDITORIUM_REMOVED,
            payload: {
                multiplexId: this.id.value,
                auditoriumId: auditorium.serial.toString(),
            },
        };
        this.record(event);

        return Result.ok(undefined);
    }

    public addSeatToAuditorium(auditoriumSerial: number, col: number, row: string): Result<void> {
        // assert the auditorium exists
        const index = auditoriumSerial - 1;
        if (this.auditoriums.length <= index || index < 0) {
            return Result.error<void>(new Error(`Auditorium with serial ${auditoriumSerial} not found in the multiplex.`));
        }
        const auditorium = this.auditoriums[index];
        return auditorium.addSeat(col, row);
    }


    public setAuditoriumMaintenance(serial: number, active: boolean): Result<void> {
        // assert the auditorium exists
        const index = serial - 1;
        if (this.auditoriums.length <= index || index < 0) {
            return Result.error(new Error(`Auditorium with serial ${serial} not found in the multiplex.`));
        }
        const auditorium = this.auditoriums[index];

        auditorium.setMaintenance();
        // record event
        const event: AuditoriumStatusChanged = {
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: MultiplexEventType.AUDITORIUM_STATUS_CHANGED,
            payload: {
                multiplexId: this.id.value,
                auditoriumId: serial.toString(),
                state: auditorium.state,
            },
        };
        this.record(event);

        return Result.ok(undefined);
    }

    // Aggregate
    private record(event: MultiplexEvent): void {
        this._domainEvents.push(event);
    }

    pullDomainEvents(): DomainEvent[] {
        const copy = [...this._domainEvents];
        this._domainEvents = [];
        return copy;
    }
}