import { EntityManager } from "typeorm";
import { City } from "../../../../../database/region";
import { BranchFeedback } from "../../entity";

export interface BranchFeedbackRepository {
    findById(id: string, city?: City, manager?: EntityManager): Promise<BranchFeedback | null>;
    findByCustomerId(customerId: string, city?: City, manager?: EntityManager): Promise<BranchFeedback[]>;
    findByCustomerBranchAndDate(customerId: string, branchId: string, visitDate: Date, city?: City, manager?: EntityManager): Promise<BranchFeedback | null>;
    findByBranchId(branchId: string, city?: City, manager?: EntityManager): Promise<BranchFeedback[]>;
    save(entity: BranchFeedback, city?: City, manager?: EntityManager): Promise<BranchFeedback>;
    deleteById(id: string, city?: City, manager?: EntityManager): Promise<void>;
}

export const BRANCH_FEEDBACK_REPOSITORY = Symbol("BRANCH_FEEDBACK_REPOSITORY");