import { DomainEvent } from "@shared/domain/domain.event";
import { Aggregate } from "./Aggregate";
import { BranchId } from "./vo/BranchId";
import { Location } from "./vo/Location";
import { MultiplexId } from "./vo/MultiplexId";
import { BranchCreated } from "./event";
import { BranchRemoved } from "./event/BranchRemoved.event";
import { BranchEventType } from "./event/types/BranchEvent.type";
import { Result } from "@shared/utils/Result";

export type BranchEvent =
    | BranchCreated
    | BranchRemoved;

// represent the branch of CinePacho, which can have multiple multiplexes
export class Branch implements Aggregate {

    public id: BranchId;
    public name: string;
    public address: string;
    public location: Location;
    private multiplex: MultiplexId[];
    // 
    private _domainEvents: DomainEvent[]; // this will hold the domain events related to the branch

    private constructor(id: BranchId, name: string, address: string, location: Location) {
        this.id = id;
        this.name = name;
        this.address = address;
        this.location = location;
        this.multiplex = [];
        this._domainEvents = [];
    }
    public static create(name: string, location: Location, address: string): Result<Branch> {
        const id = BranchId.create(); // create id for the branch
        const branch = new Branch(id, name, address, location);
        const event: BranchCreated = {
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: BranchEventType.CREATED,
            payload: {
                branchId: id.value,
                name,
                address
            }
        };
        branch.record(event);
        return Result.ok(branch);
    }

    // behavior
    public addMultiplex(multiplexId: MultiplexId): void {
        this.multiplex.push(multiplexId);
    }

    public remove(): BranchRemoved {
        const event: BranchRemoved = {
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: BranchEventType.REMOVED,
            payload: {
                branchId: this.id.value,
                name: this.name,
            },
        };
        this.record(event);
        return event;
    }
    // Aggregate
    private record(event: BranchEvent): void {
        this._domainEvents.push(event);
    }

    pullDomainEvents(): DomainEvent[] {
        const events = [...this._domainEvents];
        this._domainEvents = [];
        return events;
    }

    public static rehydrate(params: {
        id: string;
        name: string;
        address: string;
        location: Location;
    }): Result<Branch> {
        const idResult = BranchId.hydrate(params.id);
        if (idResult.isError()) {
            return Result.error(idResult.getError());
        }

        const branch = new Branch(
            idResult.getValue(),
            params.name,
            params.address,
            params.location
        );

        return Result.ok(branch);
    }
}