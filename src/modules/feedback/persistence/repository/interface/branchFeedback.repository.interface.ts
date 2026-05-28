import { EntityManager } from "typeorm";
import { City } from "../../../../database/region";
import { BranchFeedback } from "../../entity";

export interface BranchFeedbackRepository {
    findById(id: string, city?: City, manager?: EntityManager): Promise<BranchFeedback | null>;
    findByCustomerId(customerId: string, city?: City, manager?: EntityManager): Promise<BranchFeedback[]>;
    findByBranchId(branchId: string, city?: City, manager?: EntityManager): Promise<BranchFeedback[]>;
    save(entity: BranchFeedback, city?: City, manager?: EntityManager): Promise<BranchFeedback>;
}

export const BRANCH_FEEDBACK_REPOSITORY = Symbol("BRANCH_FEEDBACK_REPOSITORY");