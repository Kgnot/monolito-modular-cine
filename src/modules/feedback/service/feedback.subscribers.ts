import { Inject, Injectable, Logger, OnModuleInit } from "@nestjs/common";
import type { EventBus } from "../../../shared/domain/EventBus";
import { DomainEvent } from "../../../shared/domain/domain.event";
import { Subscriber } from "../../../shared/domain/Subscriber";

@Injectable()
export class FeedbackCreatedSubscriber implements Subscriber {
    private readonly logger = new Logger(FeedbackCreatedSubscriber.name);

    async handle(event: DomainEvent): Promise<void> {
        this.logger.debug(`Received feedback created event: ${event.eventType}`);
    }
}

@Injectable()
export class FeedbackReviewSubmittedSubscriber implements Subscriber {
    private readonly logger = new Logger(FeedbackReviewSubmittedSubscriber.name);

    async handle(event: DomainEvent): Promise<void> {
        this.logger.debug(`Received feedback review event: ${event.eventType}`);
    }
}

@Injectable()
export class FeedbackSubscriberBootstrap implements OnModuleInit {
    constructor(
        @Inject("EVENT_BUS") private readonly eventBus: EventBus,
        private readonly createdSubscriber: FeedbackCreatedSubscriber,
        private readonly reviewSubmittedSubscriber: FeedbackReviewSubmittedSubscriber,
    ) {}

    async onModuleInit(): Promise<void> {
        await this.eventBus.subscribe(this.createdSubscriber, "feedback.*.created");
        await this.eventBus.subscribe(this.reviewSubmittedSubscriber, "feedback.review.submitted");
    }
}