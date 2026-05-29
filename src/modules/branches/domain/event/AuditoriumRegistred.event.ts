import { DomainEvent } from "@shared/domain/domain.event";

export interface AuditoriumRegisteredPayload {
    multiplexId: string;
    auditoriumId: string;
}

export type AuditoriumRegistered = DomainEvent<AuditoriumRegisteredPayload>;