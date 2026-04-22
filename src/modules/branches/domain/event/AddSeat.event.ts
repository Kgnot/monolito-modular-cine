import { DomainEvent } from "@shared/domain/domain.event";

export interface AuditoriumStatusChangedPayload {
    multiplexId: string;
    auditoriumId: string;
    state: string;
}

export type AuditoriumStatusChanged = DomainEvent<AuditoriumStatusChangedPayload>;