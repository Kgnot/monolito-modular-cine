import { EntityManager } from "typeorm";
import { City } from "../../../../../database/region";
import { BranchFeedbackRepository, MovieFeedbackRepository } from "../interface";

export interface FeedbackRepositoryFactory {
    movie(city?: City, manager?: EntityManager): MovieFeedbackRepository;
    branch(city?: City, manager?: EntityManager): BranchFeedbackRepository;
}

export const FEEDBACK_REPOSITORY_FACTORY = Symbol("FEEDBACK_REPOSITORY_FACTORY");