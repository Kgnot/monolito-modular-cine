import { Inject, Injectable } from "@nestjs/common";
import { City } from "../../../database/region";
import { EventBus } from "../../../shared/domain/EventBus";
import { DomainEvent } from "../../../shared/domain/domain.event";
import { Result } from "../../../shared/utils/Result";
import { FeedbackControllerMap } from "../api";
import { CreateBranchFeedbackRequestDto, CreateMovieFeedbackRequestDto, BranchFeedbackResponseDto, MovieFeedbackResponseDto } from "../api/dto";
import { FeedbackCreatedEvent, FeedbackReviewSubmittedEvent } from "./feedback.events";
import { FeedbackNotFoundException } from "./feedback.errors";
import { FeedbackRepositoryFactory, FEEDBACK_REPOSITORY_FACTORY } from "../persistence/repository";
import { FeedbackPolicyService } from "./feedback.policy";
import { FeedbackUnitOfWorkImpl } from "../unit-of-work";

@Injectable()
export class FeedbackService {
    constructor(
        private readonly mapper: FeedbackControllerMap,
        private readonly policy: FeedbackPolicyService,
        private readonly unitOfWork: FeedbackUnitOfWorkImpl,
        @Inject("EVENT_BUS") private readonly eventBus: EventBus,
        @Inject(FEEDBACK_REPOSITORY_FACTORY) private readonly repositoryFactory: FeedbackRepositoryFactory,
    ) {}

    private unwrap<T>(result: Result<T>): T {
        if (result.isError()) {
            throw result.getError();
        }

        return result.getValue();
    }

    private async publish(events: DomainEvent[]): Promise<void> {
        await this.eventBus.publish(events);
    }

    async submitMovieFeedback(city: City, dto: CreateMovieFeedbackRequestDto): Promise<MovieFeedbackResponseDto> {
        const rating = this.unwrap(this.policy.validateRating(dto.rating, "rating"));
        const comment = this.unwrap(this.policy.validateComment(dto.comment));
        this.unwrap(this.policy.validateMovieWindow(new Date(dto.showEndedAt)));

        return this.unitOfWork.execute(city, async (manager) => {
            const repository = this.repositoryFactory.movie(city, manager);
            const entity = this.mapper.createMovieFeedbackRequestToEntity(dto);
            entity.rating = rating;
            entity.comment = comment;

            const saved = await repository.save(entity, city, manager);
            await this.publish([
                new FeedbackCreatedEvent("movie", {
                    id: saved.id,
                    ticketId: saved.ticketId,
                    customerId: saved.customerId,
                    movieId: saved.movieId,
                    showId: saved.showId,
                    rating: saved.rating,
                    createdAt: saved.createdAt,
                }),
                new FeedbackReviewSubmittedEvent({
                    feedbackType: "movie",
                    feedbackId: saved.id,
                    customerId: saved.customerId,
                }),
            ]);

            return this.mapper.movieFeedbackEntityToResponseDto(saved);
        });
    }

    async getMovieFeedback(id: string, city: City): Promise<MovieFeedbackResponseDto> {
        const repository = this.repositoryFactory.movie(city);
        const entity = await repository.findById(id, city);
        if (!entity) {
            throw new FeedbackNotFoundException("Movie feedback", id);
        }

        return this.mapper.movieFeedbackEntityToResponseDto(entity);
    }

    async submitBranchFeedback(city: City, dto: CreateBranchFeedbackRequestDto): Promise<BranchFeedbackResponseDto> {
        const comment = this.unwrap(this.policy.validateComment(dto.comment));
        this.unwrap(this.policy.validateVisitDate(new Date(dto.visitDate)));
        this.unwrap(this.policy.validateBranchRatings(dto.ratingAuditorium, dto.ratingSeats, dto.ratingSnacks, dto.ratingService));

        return this.unitOfWork.execute(city, async (manager) => {
            const repository = this.repositoryFactory.branch(city, manager);
            const entity = this.mapper.createBranchFeedbackRequestToEntity(dto);
            entity.comment = comment;

            const saved = await repository.save(entity, city, manager);
            await this.publish([
                new FeedbackCreatedEvent("branch", {
                    id: saved.id,
                    customerId: saved.customerId,
                    branchId: saved.branchId,
                    visitDate: saved.visitDate,
                    createdAt: saved.createdAt,
                }),
                new FeedbackReviewSubmittedEvent({
                    feedbackType: "branch",
                    feedbackId: saved.id,
                    customerId: saved.customerId,
                }),
            ]);

            return this.mapper.branchFeedbackEntityToResponseDto(saved);
        });
    }

    async getBranchFeedback(id: string, city: City): Promise<BranchFeedbackResponseDto> {
        const repository = this.repositoryFactory.branch(city);
        const entity = await repository.findById(id, city);
        if (!entity) {
            throw new FeedbackNotFoundException("Branch feedback", id);
        }

        return this.mapper.branchFeedbackEntityToResponseDto(entity);
    }
}