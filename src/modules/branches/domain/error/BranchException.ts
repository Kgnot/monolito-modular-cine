import { HttpStatus } from "@nestjs/common";

export abstract class BranchException extends Error {
    abstract readonly code: string;
    abstract readonly statusCode: number;

    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class BranchIdException extends BranchException {
    readonly code = "INVALID_BRANCH_ID";
    readonly statusCode = HttpStatus.BAD_REQUEST;

    constructor(message: string = "BranchId is invalid") {
        super(message);
    }
}

export class BranchNotFoundException extends BranchException {
    readonly code = "BRANCH_NOT_FOUND";
    readonly statusCode = HttpStatus.NOT_FOUND;

    constructor(branchId: string) {
        super("Branch with id " + branchId + " not found");
    }
}