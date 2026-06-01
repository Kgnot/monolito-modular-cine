import { Module } from "@nestjs/common";
import { SharedKernelModule } from "../../shared/infrastructure/shared-kernel.module";
import { DatabaseModule } from "../../database/database.module";
import { FeedbackControllerMap } from "./api";
import {
    BranchFeedbackController,
    MovieFeedbackController,
} from "./controller";
import {
    BranchFeedback,
    MovieFeedback,
} from "./persistence/entity";
import {
    BRANCH_FEEDBACK_REPOSITORY,
    FEEDBACK_REPOSITORY_FACTORY,
    MOVIE_FEEDBACK_REPOSITORY,
    BranchFeedbackRepositoryImpl,
    FeedbackRepositoryFactoryImpl,
    MovieFeedbackRepositoryImpl,
} from "./persistence/repository";
import { FeedbackDatasource } from './persistence/datasource';
import {
  FeedbackCreatedSubscriber,
  FeedbackExceptionFilter,
  FeedbackReviewSubmittedSubscriber,
  FeedbackSubscriberBootstrap,
  FeedbackPolicyService,
  FeedbackService,
  GetBranchFeedbackUseCase,
  GetMovieFeedbackUseCase,
  UpdateBranchFeedbackUseCase,
  UpdateMovieFeedbackUseCase,
  DeleteBranchFeedbackUseCase,
  DeleteMovieFeedbackUseCase,
  SubmitBranchFeedbackUseCase,
  SubmitMovieFeedbackUseCase,
  GetBranchFeedbackByBranchIdUseCase,
} from './service';
import { FeedbackUnitOfWorkImpl } from "./unit-of-work";

@Module({
    imports: [
        DatabaseModule.forFeature([MovieFeedback, BranchFeedback]),
        SharedKernelModule.register("inmemory"),
    ],
    controllers: [
        MovieFeedbackController,
        BranchFeedbackController,
    ],
    providers: [
        FeedbackControllerMap,
        FeedbackDatasource,
        MovieFeedbackRepositoryImpl,
        BranchFeedbackRepositoryImpl,
        {
            provide: MOVIE_FEEDBACK_REPOSITORY,
            useClass: MovieFeedbackRepositoryImpl,
        },
        {
            provide: BRANCH_FEEDBACK_REPOSITORY,
            useClass: BranchFeedbackRepositoryImpl,
        },
        {
            provide: FEEDBACK_REPOSITORY_FACTORY,
            useClass: FeedbackRepositoryFactoryImpl,
        },
        FeedbackPolicyService,
        FeedbackUnitOfWorkImpl,
        FeedbackCreatedSubscriber,
        FeedbackReviewSubmittedSubscriber,
        FeedbackSubscriberBootstrap,
        FeedbackService,
        SubmitMovieFeedbackUseCase,
        SubmitBranchFeedbackUseCase,
        GetMovieFeedbackUseCase,
        GetBranchFeedbackUseCase,
        UpdateMovieFeedbackUseCase,
        UpdateBranchFeedbackUseCase,
        DeleteMovieFeedbackUseCase,
        DeleteBranchFeedbackUseCase,
        FeedbackExceptionFilter,
        SubmitBranchFeedbackUseCase,
        FeedbackService,
        FeedbackPolicyService,
        FeedbackUnitOfWorkImpl,
        GetBranchFeedbackUseCase,
        UpdateBranchFeedbackUseCase,
        DeleteBranchFeedbackUseCase,
        GetBranchFeedbackByBranchIdUseCase,

    ],
    exports: [
        MOVIE_FEEDBACK_REPOSITORY,
        BRANCH_FEEDBACK_REPOSITORY,
        FEEDBACK_REPOSITORY_FACTORY,
    ]
})
export class FeedbackModule { }