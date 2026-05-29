import { log } from "console";
import { DomainEvent } from "../domain/domain.event";
import { EventBus } from "../domain/EventBus";
import { Subscriber } from "../domain/Subscriber";
import { Logger } from "@nestjs/common";

export class InMemoryEventBus implements EventBus {
    /**
    * Map indicate a Patter -> Subscriber to this pattern
    * 
    */
    private handlers: Map<string, Subscriber[]> = new Map();
    private logger: Logger = new Logger(InMemoryEventBus.name);
    public async publish(events: DomainEvent[]): Promise<void> {
        this.logger.log(`Publishing ${events.length} event(s)`);
        for (const event of events) {
            this.logger.debug(`Processing event: ${event.eventType}`);
            const matchedSubscribers: Subscriber[] = []
            for (const [pattern, subscriber] of this.handlers.entries()) {
                if (this.matches(pattern, event.eventType)) {
                    matchedSubscribers.push(...subscriber);
                }
            }
            await Promise.all(
                matchedSubscribers.map(sub => sub.handle(event))
            );
        }
    }
    /**
     * subscribe to a pattern
    */
    public async subscribe(subscriber: Subscriber, pattern: string): Promise<void> {
        const existing = this.handlers.get(pattern) || [];
        this.handlers.set(pattern, [...existing, subscriber]);
    }

    // Matches method: 
    private matches(pattern: string, eventType: string): boolean {
        const regex = pattern
            .replace(/\./g, "\\.")
            .replace(/\*/g, "[^.]+")
            .replace(/#/g, ".*");

        return new RegExp(`^${regex}$`).test(eventType);
    }
}