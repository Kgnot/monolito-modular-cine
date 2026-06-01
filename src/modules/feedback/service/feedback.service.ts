import { Inject, Injectable, Optional } from "@nestjs/common";
import { City } from "../../../database/region";
import type { EventBus } from "../../../shared/domain/EventBus";
import { DomainEvent } from "../../../shared/domain/domain.event";
import { Result } from "../../../shared/utils/Result";
import { FeedbackControllerMap } from "../api";
import { CreateMultiplexFeedbackRequestDto, CreateMovieFeedbackRequestDto, UpdateBranchFeedbackRequestDto, UpdateMovieFeedbackRequestDto, BranchFeedbackResponseDto, MovieFeedbackResponseDto } from "../api/dto";
import { FeedbackCreatedEvent, FeedbackReviewSubmittedEvent } from "./feedback.events";
import {
    FeedbackNotFoundException,
    FeedbackMovieDuplicateException,
    FeedbackBranchDuplicateException,
    FeedbackExternalCustomerNotFoundException,
    FeedbackExternalTicketNotFoundException,
    FeedbackExternalShowNotFoundException,
    FeedbackExternalMovieNotFoundException,
    FeedbackExternalBranchNotFoundException,
    FeedbackUpdateNoChangesException,
} from "./feedback.errors";
import { FEEDBACK_REPOSITORY_FACTORY } from "../persistence/repository";
import type { FeedbackRepositoryFactory } from "../persistence/repository";
import { FeedbackPolicyService } from "./feedback.policy";
import { FeedbackUnitOfWorkImpl } from "../unit-of-work";
import {
    EXTERNAL_CUSTOMER_PORT,
    EXTERNAL_TICKET_PORT,
    EXTERNAL_SHOW_PORT,
    EXTERNAL_MOVIE_PORT,
    EXTERNAL_BRANCH_PORT,
    type ExternalCustomerPort,
    type ExternalTicketPort,
    type ExternalShowPort,
    type ExternalMoviePort,
    type ExternalBranchPort,
} from "../ports/external-entities.port";

@Injectable()
export class FeedbackService {
    constructor(
        private readonly mapper: FeedbackControllerMap,
        private readonly policy: FeedbackPolicyService,
        private readonly unitOfWork: FeedbackUnitOfWorkImpl,
        @Inject("EVENT_BUS") private readonly eventBus: EventBus,
        @Inject(FEEDBACK_REPOSITORY_FACTORY) private readonly repositoryFactory: FeedbackRepositoryFactory,
        @Optional() @Inject(EXTERNAL_CUSTOMER_PORT) private readonly customerPort?: ExternalCustomerPort,
        @Optional() @Inject(EXTERNAL_TICKET_PORT) private readonly ticketPort?: ExternalTicketPort,
        @Optional() @Inject(EXTERNAL_SHOW_PORT) private readonly showPort?: ExternalShowPort,
        @Optional() @Inject(EXTERNAL_MOVIE_PORT) private readonly moviePort?: ExternalMoviePort,
        @Optional() @Inject(EXTERNAL_BRANCH_PORT) private readonly branchPort?: ExternalBranchPort,
    ) {}

    private unwrap<T>(result: Result<T>): T {
        if (result.isError()) {
            throw result.getError();
        }

        return result.getValue();
    }

    async getBranchFeedbackByBranchId(branchId: string, city: City): Promise<BranchFeedbackResponseDto[]> {
        const repository = this.repositoryFactory.branch(city);
        const entities = await repository.findByMultiplexId(branchId, city);
        return entities.map((e) => this.mapper.branchFeedbackEntityToResponseDto(e));
    }


    private async publish(events: DomainEvent[]): Promise<void> {
        await this.eventBus.publish(events);
    }

    async submitMovieFeedback(city: City, dto: CreateMovieFeedbackRequestDto): Promise<MovieFeedbackResponseDto> {
        const rating = this.unwrap(this.policy.validateRating(dto.rating, "rating"));
        const comment = this.unwrap(this.policy.validateComment(dto.comment));
        this.unwrap(this.policy.validateMovieWindow(new Date(dto.showEndedAt)));

        // Validar entidades externas si los ports están disponibles
        if (this.customerPort) {
            const customerExists = await this.customerPort.existsById(dto.customerId, city);
            if (customerExists.isError()) {
                throw customerExists.getError();
            }
            if (!customerExists.getValue()) {
                throw new FeedbackExternalCustomerNotFoundException(dto.customerId);
            }
        }

        if (this.ticketPort) {
            const ticketExists = await this.ticketPort.existsByIdAndCustomerId(dto.ticketId, dto.customerId, city);
            if (ticketExists.isError()) {
                throw ticketExists.getError();
            }
            if (!ticketExists.getValue()) {
                throw new FeedbackExternalTicketNotFoundException(dto.ticketId);
            }
        }

        if (this.showPort) {
            const showExists = await this.showPort.existsById(dto.showId, city);
            if (showExists.isError()) {
                throw showExists.getError();
            }
            if (!showExists.getValue()) {
                throw new FeedbackExternalShowNotFoundException(dto.showId);
            }
        }

        if (this.moviePort) {
            const movieExists = await this.moviePort.existsById(dto.movieId, city);
            if (movieExists.isError()) {
                throw movieExists.getError();
            }
            if (!movieExists.getValue()) {
                throw new FeedbackExternalMovieNotFoundException(dto.movieId);
            }
        }

        return this.unitOfWork.execute(city, async (manager) => {
            const repository = this.repositoryFactory.movie(city, manager);

            // Validar idempotencia: ya existe feedback para este ticket del mismo customer
            const existing = await repository.findByTicketAndCustomerId(dto.ticketId, dto.customerId, city, manager);
            if (existing) {
                throw new FeedbackMovieDuplicateException(dto.ticketId);
            }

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

    async updateMovieFeedback(city: City, id: string, dto: UpdateMovieFeedbackRequestDto): Promise<MovieFeedbackResponseDto> {
        const hasChanges = dto.rating !== undefined || dto.comment !== undefined;
        if (!hasChanges) {
            throw new FeedbackUpdateNoChangesException("movie feedback");
        }

        return this.unitOfWork.execute(city, async (manager) => {
            const repository = this.repositoryFactory.movie(city, manager);
            const entity = await repository.findById(id, city, manager);
            if (!entity) {
                throw new FeedbackNotFoundException("Movie feedback", id);
            }

            if (dto.rating !== undefined) {
                entity.rating = this.unwrap(this.policy.validateRating(dto.rating, "rating"));
            }

            if (dto.comment !== undefined) {
                entity.comment = this.unwrap(this.policy.validateComment(dto.comment));
            }

            const saved = await repository.save(entity, city, manager);
            return this.mapper.movieFeedbackEntityToResponseDto(saved);
        });
    }

    async deleteMovieFeedback(city: City, id: string): Promise<{ id: string; deleted: true }> {
        return this.unitOfWork.execute(city, async (manager) => {
            const repository = this.repositoryFactory.movie(city, manager);
            const entity = await repository.findById(id, city, manager);
            if (!entity) {
                throw new FeedbackNotFoundException("Movie feedback", id);
            }

            await repository.deleteById(id, city, manager);
            return { id, deleted: true as const };
        });
    }

    async submitBranchFeedback(city: City, dto: CreateMultiplexFeedbackRequestDto): Promise<BranchFeedbackResponseDto> {
        const comment = this.unwrap(this.policy.validateComment(dto.comment));
        this.unwrap(this.policy.validateVisitDate(new Date(dto.visitDate)));
        this.unwrap(this.policy.validateBranchRatings(dto.ratingAuditorium, dto.ratingSeats, dto.ratingSnacks, dto.ratingService));

        // Validar entidades externas si los ports están disponibles
        if (this.customerPort) {
            const customerExists = await this.customerPort.existsById(dto.customerId, city);
            if (customerExists.isError()) {
                throw customerExists.getError();
            }
            if (!customerExists.getValue()) {
                throw new FeedbackExternalCustomerNotFoundException(dto.customerId);
            }
        }

        if (this.branchPort) {
            const branchExists = await this.branchPort.existsById(dto.multiplexId, city);
            if (branchExists.isError()) {
                throw branchExists.getError();
            }
            if (!branchExists.getValue()) {
                throw new FeedbackExternalBranchNotFoundException(dto.multiplexId);
            }
        }

        return this.unitOfWork.execute(city, async (manager) => {
            const repository = this.repositoryFactory.branch(city, manager);
            const visitDate = new Date(dto.visitDate);

            // Validar idempotencia: ya existe feedback para este customer + branch + fecha
            const existing = await repository.findByCustomerMultiplexAndDate(dto.customerId, dto.multiplexId, visitDate, city, manager);
            if (existing) {
                throw new FeedbackBranchDuplicateException(dto.customerId, dto.multiplexId, visitDate.toISOString());
            }

            const entity = this.mapper.createBranchFeedbackRequestToEntity(dto);
            entity.comment = comment;

            const saved = await repository.save(entity, city, manager);
            await this.publish([
                new FeedbackCreatedEvent("branch", {
                    id: saved.id,
                    customerId: saved.customerId,
                    branchId: saved.multiplexId,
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

    async updateBranchFeedback(city: City, id: string, dto: UpdateBranchFeedbackRequestDto): Promise<BranchFeedbackResponseDto> {
        const hasChanges =
            dto.ratingAuditorium !== undefined ||
            dto.ratingSeats !== undefined ||
            dto.ratingSnacks !== undefined ||
            dto.ratingService !== undefined ||
            dto.comment !== undefined;

        if (!hasChanges) {
            throw new FeedbackUpdateNoChangesException("branch feedback");
        }

        return this.unitOfWork.execute(city, async (manager) => {
            const repository = this.repositoryFactory.branch(city, manager);
            const entity = await repository.findById(id, city, manager);
            if (!entity) {
                throw new FeedbackNotFoundException("Branch feedback", id);
            }

            if (dto.ratingAuditorium !== undefined) {
                entity.ratingAuditorium = this.unwrap(this.policy.validateRating(dto.ratingAuditorium, "ratingAuditorium"));
            }

            if (dto.ratingSeats !== undefined) {
                entity.ratingSeats = this.unwrap(this.policy.validateRating(dto.ratingSeats, "ratingSeats"));
            }

            if (dto.ratingSnacks !== undefined) {
                entity.ratingSnacks = this.unwrap(this.policy.validateRating(dto.ratingSnacks, "ratingSnacks"));
            }

            if (dto.ratingService !== undefined) {
                entity.ratingService = this.unwrap(this.policy.validateRating(dto.ratingService, "ratingService"));
            }

            if (dto.comment !== undefined) {
                entity.comment = this.unwrap(this.policy.validateComment(dto.comment));
            }

            const saved = await repository.save(entity, city, manager);
            return this.mapper.branchFeedbackEntityToResponseDto(saved);
        });
    }

    async deleteBranchFeedback(city: City, id: string): Promise<{ id: string; deleted: true }> {
        return this.unitOfWork.execute(city, async (manager) => {
            const repository = this.repositoryFactory.branch(city, manager);
            const entity = await repository.findById(id, city, manager);
            if (!entity) {
                throw new FeedbackNotFoundException("Branch feedback", id);
            }

            await repository.deleteById(id, city, manager);
            return { id, deleted: true as const };
        });
    }
}