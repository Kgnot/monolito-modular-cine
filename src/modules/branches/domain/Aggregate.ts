import { DomainEvent } from "@shared/domain/domain.event";

export interface Aggregate {
    // this interface will be implemented by the Branch aggregate root
    // it will have a method to get the domain events related to the aggregate
    pullDomainEvents(): DomainEvent[]; // this will return the domain events related to the aggregate
} 