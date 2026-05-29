import { Injectable } from "@nestjs/common";
import { EntityManager } from "typeorm";
import { City } from "../../../../../database/region";
import { FeedbackDatasource } from "../../datasource";
import { MovieFeedback } from "../../entity";
import { MovieFeedbackRepository } from "../interface";

@Injectable()
export class MovieFeedbackRepositoryImpl implements MovieFeedbackRepository {
    constructor(private readonly feedbackDatasource: FeedbackDatasource) {}

    private repository(city: City, manager?: EntityManager) {
        return this.feedbackDatasource.getRepository(MovieFeedback, city, manager);
    }

    findById(id: string, city: City = City.BOGOTA, manager?: EntityManager): Promise<MovieFeedback | null> {
        return this.repository(city, manager).findOne({ where: { id } });
    }

    findByTicketId(ticketId: string, city: City = City.BOGOTA, manager?: EntityManager): Promise<MovieFeedback | null> {
        return this.repository(city, manager).findOne({ where: { ticketId } });
    }

    findByTicketAndCustomerId(ticketId: string, customerId: string, city: City = City.BOGOTA, manager?: EntityManager): Promise<MovieFeedback | null> {
        return this.repository(city, manager).findOne({ where: { ticketId, customerId } });
    }

    findByCustomerId(customerId: string, city: City = City.BOGOTA, manager?: EntityManager): Promise<MovieFeedback[]> {
        return this.repository(city, manager).find({ where: { customerId }, order: { createdAt: "DESC" } });
    }

    findByMovieId(movieId: string, city: City = City.BOGOTA, manager?: EntityManager): Promise<MovieFeedback[]> {
        return this.repository(city, manager).find({ where: { movieId }, order: { createdAt: "DESC" } });
    }

    save(entity: MovieFeedback, city: City = City.BOGOTA, manager?: EntityManager): Promise<MovieFeedback> {
        return this.repository(city, manager).save(entity);
    }

    async deleteById(id: string, city: City = City.BOGOTA, manager?: EntityManager): Promise<void> {
        await this.repository(city, manager).delete({ id });
    }
}