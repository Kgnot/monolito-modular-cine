import { DomainEvent } from "@shared/domain/domain.event";

export interface BranchCreatedPayload {
    branchId: string;
    name: string;
    address: string;
}

export type BranchCreated = DomainEvent<BranchCreatedPayload>;