import { Injectable } from "@nestjs/common";
import { City } from "../../../database/region";
import {
    BranchFeedback,
    MovieFeedback,
} from "../persistence/entity";
import {
    BranchFeedbackResponseDto,
    CreateMultiplexFeedbackRequestDto,
    CreateMovieFeedbackRequestDto,
    MovieFeedbackResponseDto,
} from "./dto";

@Injectable()
export class FeedbackControllerMap {
    resolveCity(rawCity?: string): City {
        const normalized = (rawCity ?? City.BOGOTA).trim().toLowerCase();
        return Object.values(City).includes(normalized as City)
            ? (normalized as City)
            : City.BOGOTA;
    }

    createMovieFeedbackRequestToEntity(dto: CreateMovieFeedbackRequestDto): MovieFeedback {
        const feedback = new MovieFeedback();
        feedback.ticketId = dto.ticketId;
        feedback.customerId = dto.customerId;
        feedback.movieId = dto.movieId;
        feedback.showId = dto.showId;
        feedback.rating = dto.rating;
        feedback.comment = dto.comment ? dto.comment.trim() : null;
        return feedback;
    }

    movieFeedbackEntityToResponseDto(entity: MovieFeedback): MovieFeedbackResponseDto {
        return {
            id: entity.id,
            ticketId: entity.ticketId,
            customerId: entity.customerId,
            movieId: entity.movieId,
            showId: entity.showId,
            rating: entity.rating,
            comment: entity.comment ?? null,
            createdAt: entity.createdAt,
        };
    }

    createBranchFeedbackRequestToEntity(dto: CreateMultiplexFeedbackRequestDto): BranchFeedback {
        const feedback = new BranchFeedback();
        feedback.customerId = dto.customerId;
        feedback.multiplexId = dto.multiplexId;
        feedback.visitDate = new Date(dto.visitDate);
        feedback.ratingAuditorium = dto.ratingAuditorium ?? null;
        feedback.ratingSeats = dto.ratingSeats ?? null;
        feedback.ratingSnacks = dto.ratingSnacks ?? null;
        feedback.ratingService = dto.ratingService ?? null;
        feedback.comment = dto.comment ? dto.comment.trim() : null;
        return feedback;
    }

    branchFeedbackEntityToResponseDto(entity: BranchFeedback): BranchFeedbackResponseDto {
        return {
            id: entity.id,
            customerId: entity.customerId,
            branchId: entity.multiplexId,
            visitDate: entity.visitDate,
            ratingAuditorium: entity.ratingAuditorium ?? null,
            ratingSeats: entity.ratingSeats ?? null,
            ratingSnacks: entity.ratingSnacks ?? null,
            ratingService: entity.ratingService ?? null,
            comment: entity.comment ?? null,
            createdAt: entity.createdAt,
        };
    }
}