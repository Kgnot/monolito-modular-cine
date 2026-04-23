import { DomainEvent } from "@shared/domain/domain.event";

export interface AuditoriumRemovedPayload {
    multiplexId: string;
    auditoriumId: string;
    branchId: string;
}

export type AuditoriumRemoved = DomainEvent<AuditoriumRemovedPayload>;