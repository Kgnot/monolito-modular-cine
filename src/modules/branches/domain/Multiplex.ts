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

        const exists = this.auditoriums.find(a => a.serial === auditorium.serial);
        if (exists) {
            return Result.error(new Error("Auditorium already exists"));
        }

        this.auditoriums.push(auditorium);

        this.record({
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: "multiplex.auditorium.added",
            payload: {
                multiplexId: this.id.value,
                auditoriumId: auditorium.serial.toString(),
                capacity: auditorium.capacity
            }
        });

        return Result.ok(undefined);
    }

    public addAuditoriumWithSeats(serial: number, layout: Record<string, number>): Result<void> {
        const auditoriumResult = Auditorium.createWithLayout(serial, layout);
        if (auditoriumResult.isError()) {
            return Result.error(auditoriumResult.getError());
        }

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
        const index = this.auditoriums.findIndex(a => a.serial === serial);
        if (index === -1) {
            return Result.error(new Error("Auditorium not found"));
        }

        const auditorium = this.auditoriums[index];
        this.auditoriums.splice(index, 1);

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
        const auditorium = this.auditoriums.find(a => a.serial === auditoriumSerial);
        if (!auditorium) {
            return Result.error<void>(new Error(`Auditorium with serial ${auditoriumSerial} not found in the multiplex.`));
        }
        return auditorium.addSeat(col, row);
    }


    public setAuditoriumMaintenance(serial: number, active: boolean): Result<void> {
        const auditorium = this.auditoriums.find(a => a.serial === serial);
        if (!auditorium) {
            return Result.error(new Error("Auditorium not found"));
        }

        auditorium.setMaintenance();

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