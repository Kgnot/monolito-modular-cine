import { DomainEvent } from "./domain.event";

export interface Subscriber<TPayload = unknown> {
    handle(event: DomainEvent<TPayload>): Promise<void>; // a useful method for handle the action in response to a received event
}