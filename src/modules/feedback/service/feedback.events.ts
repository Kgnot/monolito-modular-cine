import { randomUUID } from "crypto";
import { DomainEvent } from "../../../shared/domain/domain.event";

export interface FeedbackCreatedPayload {
    type: "movie" | "branch";
    id: string;
    ticketId?: string;
    customerId: string;
    movieId?: string;
    showId?: string;
    branchId?: string;
    visitDate?: Date;
    rating?: number;
    createdAt?: Date;
}

export interface FeedbackReviewSubmittedPayload {
    feedbackType: "movie" | "branch";
    feedbackId: string;
    customerId: string;
}

export class FeedbackCreatedEvent implements DomainEvent<FeedbackCreatedPayload> {
    eventId = randomUUID();
    occurredOn = new Date();
    eventType: string;
    payload: FeedbackCreatedPayload;
    isExternal = false;

    constructor(type: "movie" | "branch", payload: Omit<FeedbackCreatedPayload, "type">) {
        this.payload = { ...payload, type };
        this.eventType = `feedback.${type}.created`;
    }
}

export class FeedbackReviewSubmittedEvent implements DomainEvent<FeedbackReviewSubmittedPayload> {
    eventId = randomUUID();
    occurredOn = new Date();
    eventType = "feedback.review.submitted";
    isExternal = false;

    constructor(public payload: FeedbackReviewSubmittedPayload) {}
}