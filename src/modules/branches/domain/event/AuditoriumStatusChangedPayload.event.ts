import { DomainEvent } from "@shared/domain/domain.event";

export interface AuditoriumStateChangedPayload {
    auditoriumId: string;
    previousState: string;
    newState: string;
}

export type AuditoriumStateChanged = DomainEvent<AuditoriumStateChangedPayload>;