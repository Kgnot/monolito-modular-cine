import { Injectable } from "@nestjs/common";
import { EntityManager } from "typeorm";
import { City } from "../../../../database/region";
import { BranchFeedbackRepositoryImpl } from "../impl";
import { MovieFeedbackRepositoryImpl } from "../impl";
import { BranchFeedbackRepository, MovieFeedbackRepository } from "../interface";
import { FeedbackRepositoryFactory } from "./feedback.repository.factory";

@Injectable()
export class FeedbackRepositoryFactoryImpl implements FeedbackRepositoryFactory {
    constructor(
        private readonly movieFeedbackRepository: MovieFeedbackRepositoryImpl,
        private readonly branchFeedbackRepository: BranchFeedbackRepositoryImpl,
    ) {}

    movie(city: City = City.CENTRAL, manager?: EntityManager): MovieFeedbackRepository {
        return {
            findById: (id, targetCity = city, targetManager = manager) => this.movieFeedbackRepository.findById(id, targetCity, targetManager),
            findByTicketId: (ticketId, targetCity = city, targetManager = manager) => this.movieFeedbackRepository.findByTicketId(ticketId, targetCity, targetManager),
            findByCustomerId: (customerId, targetCity = city, targetManager = manager) => this.movieFeedbackRepository.findByCustomerId(customerId, targetCity, targetManager),
            findByMovieId: (movieId, targetCity = city, targetManager = manager) => this.movieFeedbackRepository.findByMovieId(movieId, targetCity, targetManager),
            save: (entity, targetCity = city, targetManager = manager) => this.movieFeedbackRepository.save(entity, targetCity, targetManager),
        };
    }

    branch(city: City = City.CENTRAL, manager?: EntityManager): BranchFeedbackRepository {
        return {
            findById: (id, targetCity = city, targetManager = manager) => this.branchFeedbackRepository.findById(id, targetCity, targetManager),
            findByCustomerId: (customerId, targetCity = city, targetManager = manager) => this.branchFeedbackRepository.findByCustomerId(customerId, targetCity, targetManager),
            findByBranchId: (branchId, targetCity = city, targetManager = manager) => this.branchFeedbackRepository.findByBranchId(branchId, targetCity, targetManager),
            save: (entity, targetCity = city, targetManager = manager) => this.branchFeedbackRepository.save(entity, targetCity, targetManager),
        };
    }
}