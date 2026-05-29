import { DomainEvent } from "@shared/domain/domain.event";

export interface MultiplexCreatedPayload {
    multiplexId: string;
    name: string;
    capacity: number;
    branchId: string;
}

export type MultiplexCreated = DomainEvent<MultiplexCreatedPayload>;