import { DomainEvent } from "@shared/domain/domain.event";

export interface AuditoriumAddedPayload {
    multiplexId: string;
    auditoriumId: string;
    capacity: number;
}

export type AuditoriumAdded = DomainEvent<AuditoriumAddedPayload>;