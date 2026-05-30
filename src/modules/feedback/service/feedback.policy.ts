import { Injectable } from "@nestjs/common";
import { Result } from "../../../shared/utils/Result";
import {
    FeedbackBranchRatingRequiredException,
    FeedbackCommentTooLongException,
    FeedbackMovieWindowExpiredException,
    FeedbackRatingOutOfRangeException,
    FeedbackShowEndedAtInvalidException,
    FeedbackVisitDateInvalidException,
} from "./feedback.errors";
import {
    FEEDBACK_MAX_COMMENT_LENGTH,
    FEEDBACK_MAX_RATING,
    FEEDBACK_MIN_RATING,
    FEEDBACK_MOVIE_WINDOW_HOURS,
} from "../utils";

@Injectable()
export class FeedbackPolicyService {
    validateRating(rating: number, field = "rating"): Result<number> {
        if (!Number.isInteger(rating) || rating < FEEDBACK_MIN_RATING || rating > FEEDBACK_MAX_RATING) {
            return Result.error(new FeedbackRatingOutOfRangeException(field, FEEDBACK_MIN_RATING, FEEDBACK_MAX_RATING));
        }

        return Result.ok(rating);
    }

    validateComment(comment?: string | null): Result<string | null> {
        if (comment === undefined || comment === null) {
            return Result.ok(null);
        }

        const normalized = comment.trim();
        if (normalized.length > FEEDBACK_MAX_COMMENT_LENGTH) {
            return Result.error(new FeedbackCommentTooLongException(FEEDBACK_MAX_COMMENT_LENGTH));
        }

        return Result.ok(normalized.length > 0 ? normalized : null);
    }

    validateBranchRatings(
        ratingAuditorium?: number | null,
        ratingSeats?: number | null,
        ratingSnacks?: number | null,
        ratingService?: number | null,
    ): Result<void> {
        const providedRatings = [ratingAuditorium, ratingSeats, ratingSnacks, ratingService].filter((value) => value !== null && value !== undefined);

        if (providedRatings.length === 0) {
            return Result.error(new FeedbackBranchRatingRequiredException());
        }

        for (const [field, value] of [
            ["ratingAuditorium", ratingAuditorium],
            ["ratingSeats", ratingSeats],
            ["ratingSnacks", ratingSnacks],
            ["ratingService", ratingService],
        ] as Array<[string, number | null | undefined]>) {
            if (value !== null && value !== undefined) {
                const validation = this.validateRating(value, field);
                if (validation.isError()) {
                    return Result.error(validation.getError());
                }
            }
        }

        return Result.ok(undefined);
    }

    validateMovieWindow(showEndedAt: Date, currentDate: Date = new Date()): Result<void> {
        const endedAt = new Date(showEndedAt);
        if (Number.isNaN(endedAt.getTime())) {
            return Result.error(new FeedbackShowEndedAtInvalidException());
        }

        const hoursElapsed = (currentDate.getTime() - endedAt.getTime()) / (1000 * 60 * 60);
        if (hoursElapsed > FEEDBACK_MOVIE_WINDOW_HOURS) {
            return Result.error(new FeedbackMovieWindowExpiredException(endedAt, currentDate));
        }

        return Result.ok(undefined);
    }

    validateVisitDate(visitDate: Date, currentDate: Date = new Date()): Result<void> {
        const parsed = new Date(visitDate);
        if (Number.isNaN(parsed.getTime()) || parsed.getTime() > currentDate.getTime()) {
            return Result.error(new FeedbackVisitDateInvalidException());
        }

        return Result.ok(undefined);
    }
}