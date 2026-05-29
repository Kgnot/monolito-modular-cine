import { HttpStatus } from "@nestjs/common";
import { InfrastructureException } from "./InfrastructurePersistence.error";

export class BranchEntityNotFoundInfException extends InfrastructureException {
    readonly code = "BRANCH_ENTITY_NOT_FOUND";
    readonly statusCode = HttpStatus.NOT_FOUND;

    constructor(branchId: string) {
        super(`Branch entity ${branchId} not found in database`);
    }
}
