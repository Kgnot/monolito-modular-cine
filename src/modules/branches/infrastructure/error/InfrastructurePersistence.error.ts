import { HttpStatus } from "@nestjs/common";

export abstract class InfrastructureException extends Error {
    abstract readonly code: string;
    abstract readonly statusCode: number;

    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class RepositoryPersistenceUnexpectedInfException extends InfrastructureException {
    readonly code = "REPOSITORY_PERSISTENCE_ERROR";
    readonly statusCode = HttpStatus.INTERNAL_SERVER_ERROR;

    constructor(message = "Unexpected persistence error") {
        super(message);
    }
}

export class MissingQueryParameterInfraException extends InfrastructureException {
    readonly code = "MISSING_QUERY_PARAMETER";
    readonly statusCode = HttpStatus.BAD_REQUEST;

    constructor(required: string) {
        super(`Missing required query parameter: ${required}`);
    }
}
