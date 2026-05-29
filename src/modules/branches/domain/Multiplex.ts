import { Result } from "@shared/utils/Result";
import { DomainEvent } from "@shared/domain/domain.event";
import { Aggregate } from "./Aggregate";
import { MultiplexId } from "./vo/MultiplexId";
import { AuditoriumId } from "./vo/AuditoriumId";
import {
    MultiplexCreated,
    AuditoriumAdded,
    AuditoriumRemoved,
    MultiplexEventType,
    AuditoriumRegistered,
    AuditoriumEventType
} from "./event";
import { BranchId } from "./vo/BranchId";
import { MultiplexCapacityException } from "./error/MultiplexException";

export type MultiplexEvent =
    | MultiplexCreated
    | AuditoriumAdded
    | AuditoriumRemoved
    | AuditoriumRegistered;
export class Multiplex implements Aggregate {

    public readonly id: MultiplexId;
    public readonly branchId: BranchId;
    public name: string;
    public capacity: number;
    private auditoriumIds: Set<string>;
    private _domainEvents: MultiplexEvent[];

    private constructor(id: MultiplexId, branchId: BranchId, name: string, capacity: number = 0) {
        this.id = id;
        this.branchId = branchId;
        this.name = name;
        this.capacity = capacity;
        this.auditoriumIds = new Set();
        this._domainEvents = [];
    }

    // Factory 

    public static create(branchId: BranchId, name: string, capacity: number = 0): Multiplex {
        const multiplex = new Multiplex(MultiplexId.create(), branchId, name, capacity);

        const event: MultiplexCreated = {
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: MultiplexEventType.CREATED,
            payload: {
                multiplexId: multiplex.id.value,
                name,
                capacity,
                branchId: multiplex.branchId.value,
            },
        };
        multiplex.record(event);

        return multiplex;
    }

    public registerAuditorium(auditoriumId: AuditoriumId): Result<void> {
        if (this.auditoriumIds.size >= this.capacity) {
            return Result.error(new MultiplexCapacityException("Multiplex capacity reached"));
        }

        if (this.auditoriumIds.has(auditoriumId.value)) {
            return Result.error(new MultiplexCapacityException("Auditorium already registered in this multiplex"));
        }

        this.auditoriumIds.add(auditoriumId.value);

        const event: AuditoriumRegistered = {
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: AuditoriumEventType.REGISTERED,
            payload: {
                multiplexId: this.id.value,
                auditoriumId: auditoriumId.value,
            },
        };
        this.record(event);

        return Result.ok(undefined);
    }

    public unregisterAuditorium(auditoriumId: AuditoriumId): Result<void> {
        if (!this.auditoriumIds.has(auditoriumId.value)) {
            return Result.error(new MultiplexCapacityException("Auditorium not found in this multiplex"));
        }

        this.auditoriumIds.delete(auditoriumId.value);

        const event: AuditoriumRemoved = {
            eventId: crypto.randomUUID(),
            occurredOn: new Date(),
            eventType: MultiplexEventType.AUDITORIUM_REMOVED,
            payload: {
                multiplexId: this.id.value,
                auditoriumId: auditoriumId.value,
                branchId: this.branchId.value,
            },
        };
        this.record(event);

        return Result.ok(undefined);
    }

    public hasAuditorium(auditoriumId: AuditoriumId): boolean {
        return this.auditoriumIds.has(auditoriumId.value);
    }

    public getAuditoriumIds(): string[] {
        return [...this.auditoriumIds];
    }
    // rehydratate
    public static rehydrate(params: {
        id: string;
        branchId: string;
        name: string;
        capacity?: number;
    }): Result<Multiplex> {
        const multiplexIdResult = MultiplexId.rehydrate(params.id);
        if (multiplexIdResult.isError()) return Result.error(multiplexIdResult.getError());

        const branchIdResult = BranchId.hydrate(params.branchId);
        if (branchIdResult.isError()) return Result.error(branchIdResult.getError());

        const multiplex = new Multiplex(
            multiplexIdResult.getValue(),
            branchIdResult.getValue(),
            params.name,
            params.capacity ?? 0
        );

        return Result.ok(multiplex);
    }

    // ─── Aggregate ─────────────────────────────────────────────────────

    private record(event: MultiplexEvent): void {
        this._domainEvents.push(event);
    }

    pullDomainEvents(): DomainEvent[] {
        const copy = [...this._domainEvents];
        this._domainEvents = [];
        return copy;
    }
}