import { DomainEvent } from "@shared/domain/domain.event";

export interface BranchRemovedPayload {
    branchId: string;
    name: string;
}

export type BranchRemoved = DomainEvent<BranchRemovedPayload>;