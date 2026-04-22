import { DomainEvent } from "./domain.event";
import { Subscriber } from "./Subscriber";

export interface EventBus {
    publish(events: DomainEvent[]): Promise<void>;
    subscribe(subscribe: Subscriber, pattern: string): Promise<void>; // pattern indicate us de type event, like: user.created.** like rabbitmq
}