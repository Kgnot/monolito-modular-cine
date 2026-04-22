import { DomainEvent } from "../domain/domain.event";
import { EventBus } from "../domain/EventBus";
import { Subscriber } from "../domain/Subscriber";
import { InMemoryEventBus } from "./InMemoryEventBus";
import { RabbitMQEventBus } from "./RabbitMQEventBus";

export class HybridEventBus implements EventBus {

    constructor(
        private internalBus: InMemoryEventBus,
        private externalBus: RabbitMQEventBus
    ) { }
    async publish(events: DomainEvent[]): Promise<void> {
        const internalEvents = events.filter(event => !event.isExternal);
        const externalEvents = events.filter(event => event.isExternal);
        await Promise.all([
            this.internalBus.publish(internalEvents),
            this.externalBus.publish(externalEvents)
        ]);
    }
    async subscribe(subscribe: Subscriber, pattern: string): Promise<void> {
        // when we implemented external we can subcribe on this bus.
        return this.internalBus.subscribe(subscribe, pattern);

    }
}