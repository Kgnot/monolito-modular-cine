import { EntityManager } from "typeorm";
import { City } from "../../../../../database/region";
import { MovieFeedback } from "../../entity";

export interface MovieFeedbackRepository {
    findById(id: string, city?: City, manager?: EntityManager): Promise<MovieFeedback | null>;
    findByTicketId(ticketId: string, city?: City, manager?: EntityManager): Promise<MovieFeedback | null>;
    findByTicketAndCustomerId(ticketId: string, customerId: string, city?: City, manager?: EntityManager): Promise<MovieFeedback | null>;
    findByCustomerId(customerId: string, city?: City, manager?: EntityManager): Promise<MovieFeedback[]>;
    findByMovieId(movieId: string, city?: City, manager?: EntityManager): Promise<MovieFeedback[]>;
    save(entity: MovieFeedback, city?: City, manager?: EntityManager): Promise<MovieFeedback>;
    deleteById(id: string, city?: City, manager?: EntityManager): Promise<void>;
}

export const MOVIE_FEEDBACK_REPOSITORY = Symbol("MOVIE_FEEDBACK_REPOSITORY");