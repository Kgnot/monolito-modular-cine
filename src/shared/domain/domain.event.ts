export interface DomainEvent<TPayload = unknown> {
    eventId: string;
    occurredOn: Date;
    payload?: TPayload; // use generic to accept any type of payload
    eventType: string;
    isExternal?: boolean;
}// external aim if use internal modules or kafka/rabbit to external