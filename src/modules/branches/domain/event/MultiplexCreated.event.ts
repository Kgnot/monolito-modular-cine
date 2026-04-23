import { DomainEvent } from "@shared/domain/domain.event";

export interface MultiplexCreatedPayload {
    multiplexId: string;
    name: string;
    capacity: number;
}

export type MultiplexCreated = DomainEvent<MultiplexCreatedPayload>;