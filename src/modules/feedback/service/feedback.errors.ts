import { DomainException } from "../../../shared/domain/exceptions/DomainException";

export abstract class FeedbackDomainException extends DomainException {
    abstract readonly code: string;
    abstract readonly statusCode: number;
}

export class FeedbackRatingOutOfRangeException extends FeedbackDomainException {
    readonly code = "FEEDBACK_RATING_OUT_OF_RANGE";
    readonly statusCode = 400;

    constructor(field: string, min: number, max: number) {
        super(`${field} must be between ${min} and ${max}`);
    }
}

export class FeedbackShowEndedAtInvalidException extends FeedbackDomainException {
    readonly code = "FEEDBACK_SHOW_ENDED_AT_INVALID";
    readonly statusCode = 400;

    constructor() {
        super("showEndedAt must be a valid date");
    }
}

export class FeedbackMovieWindowExpiredException extends FeedbackDomainException {
    readonly code = "FEEDBACK_MOVIE_WINDOW_EXPIRED";
    readonly statusCode = 409;

    constructor(showEndedAt: Date, currentDate: Date) {
        super(`Movie feedback window expired. Show ended at ${showEndedAt.toISOString()} and current time is ${currentDate.toISOString()}`);
    }
}

export class FeedbackCommentTooLongException extends FeedbackDomainException {
    readonly code = "FEEDBACK_COMMENT_TOO_LONG";
    readonly statusCode = 400;

    constructor(maxLength: number) {
        super(`Comment cannot exceed ${maxLength} characters`);
    }
}

export class FeedbackBranchRatingRequiredException extends FeedbackDomainException {
    readonly code = "FEEDBACK_BRANCH_RATING_REQUIRED";
    readonly statusCode = 400;

    constructor() {
        super("At least one branch rating must be provided");
    }
}

export class FeedbackVisitDateInvalidException extends FeedbackDomainException {
    readonly code = "FEEDBACK_VISIT_DATE_INVALID";
    readonly statusCode = 400;

    constructor() {
        super("visitDate cannot be in the future");
    }
}

export class FeedbackNotFoundException extends FeedbackDomainException {
    readonly code = "FEEDBACK_NOT_FOUND";
    readonly statusCode = 404;

    constructor(resource: string, id: string) {
        super(`${resource} with id ${id} not found`);
    }
}

export class FeedbackMovieDuplicateException extends FeedbackDomainException {
    readonly code = "FEEDBACK_MOVIE_DUPLICATE";
    readonly statusCode = 409;

    constructor(ticketId: string) {
        super(`Feedback for ticket ${ticketId} already exists`);
    }
}

export class FeedbackBranchDuplicateException extends FeedbackDomainException {
    readonly code = "FEEDBACK_BRANCH_DUPLICATE";
    readonly statusCode = 409;

    constructor(customerId: string, branchId: string, visitDate: string) {
        super(`Feedback for customer ${customerId} on branch ${branchId} for date ${visitDate} already exists`);
    }
}

export class FeedbackExternalTicketNotFoundException extends FeedbackDomainException {
    readonly code = "FEEDBACK_EXTERNAL_TICKET_NOT_FOUND";
    readonly statusCode = 422;

    constructor(ticketId: string) {
        super(`Ticket ${ticketId} not found or not owned by customer`);
    }
}

export class FeedbackExternalCustomerNotFoundException extends FeedbackDomainException {
    readonly code = "FEEDBACK_EXTERNAL_CUSTOMER_NOT_FOUND";
    readonly statusCode = 422;

    constructor(customerId: string) {
        super(`Customer ${customerId} not found`);
    }
}

export class FeedbackExternalShowNotFoundException extends FeedbackDomainException {
    readonly code = "FEEDBACK_EXTERNAL_SHOW_NOT_FOUND";
    readonly statusCode = 422;

    constructor(showId: string) {
        super(`Show ${showId} not found`);
    }
}

export class FeedbackExternalMovieNotFoundException extends FeedbackDomainException {
    readonly code = "FEEDBACK_EXTERNAL_MOVIE_NOT_FOUND";
    readonly statusCode = 422;

    constructor(movieId: string) {
        super(`Movie ${movieId} not found`);
    }
}

export class FeedbackExternalBranchNotFoundException extends FeedbackDomainException {
    readonly code = "FEEDBACK_EXTERNAL_BRANCH_NOT_FOUND";
    readonly statusCode = 422;

    constructor(branchId: string) {
        super(`Branch ${branchId} not found`);
    }
}

export class FeedbackUpdateNoChangesException extends FeedbackDomainException {
    readonly code = "FEEDBACK_UPDATE_NO_CHANGES";
    readonly statusCode = 400;

    constructor(resource: string) {
        super(`No update fields were provided for ${resource}`);
    }
}