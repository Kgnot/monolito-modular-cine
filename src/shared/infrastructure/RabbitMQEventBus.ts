/**
 * This one is external but it'll not be implemented
 */

import { DomainEvent } from "../domain/domain.event";
import { EventBus } from "../domain/EventBus";
import { Subscriber } from "../domain/Subscriber";

export class RabbitMQEventBus implements EventBus{
    
    publish(events: DomainEvent[]): Promise<void> {
        throw new Error("Method not implemented.");
    }
    subscribe(subscribe: Subscriber, pattern: string): Promise<void> {
        throw new Error("Method not implemented.");
    }

}