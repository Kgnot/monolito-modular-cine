import { Injectable } from "@nestjs/common";
import { EntityManager } from "typeorm";
import { City } from "../../../../../database/region";
import { FeedbackDatasource } from "../../datasource";
import { BranchFeedback } from "../../entity";
import { BranchFeedbackRepository } from "../interface";

@Injectable()
export class BranchFeedbackRepositoryImpl implements BranchFeedbackRepository {
    constructor(private readonly feedbackDatasource: FeedbackDatasource) {}

    private repository(city: City, manager?: EntityManager) {
        return this.feedbackDatasource.getRepository(BranchFeedback, city, manager);
    }

    findById(id: string, city: City = City.BOGOTA, manager?: EntityManager): Promise<BranchFeedback | null> {
        return this.repository(city, manager).findOne({ where: { id } });
    }

    findByCustomerId(customerId: string, city: City = City.BOGOTA, manager?: EntityManager): Promise<BranchFeedback[]> {
        return this.repository(city, manager).find({ where: { customerId }, order: { createdAt: "DESC" } });
    }

    findByCustomerMultiplexAndDate(customerId: string, branchId: string, visitDate: Date, city: City = City.BOGOTA, manager?: EntityManager): Promise<BranchFeedback | null> {
        return this.repository(city, manager).findOne({ where: { customerId, multiplexId: branchId, visitDate } });
    }

    findByMultiplexId(branchId: string, city: City = City.BOGOTA, manager?: EntityManager): Promise<BranchFeedback[]> {
        return this.repository(city, manager).find({ where: { multiplexId: branchId }, order: { createdAt: "DESC" } });
    }

    save(entity: BranchFeedback, city: City = City.BOGOTA, manager?: EntityManager): Promise<BranchFeedback> {
        return this.repository(city, manager).save(entity);
    }

    async deleteById(id: string, city: City = City.BOGOTA, manager?: EntityManager): Promise<void> {
        await this.repository(city, manager).delete({ id });
    }
}