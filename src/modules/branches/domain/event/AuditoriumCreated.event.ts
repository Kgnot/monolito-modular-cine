import { DomainEvent } from "@shared/domain/domain.event";

export interface AuditoriumCreatedPayload {
    auditoriumId: string;
    multiplexId: string;
    name: string;
    capacity: number;
}

export type AuditoriumCreated = DomainEvent<AuditoriumCreatedPayload>;