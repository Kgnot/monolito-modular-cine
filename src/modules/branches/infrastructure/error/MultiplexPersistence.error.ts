import { HttpStatus } from "@nestjs/common";
import { InfrastructureException } from "./InfrastructurePersistence.error";

export class MultiplexEntityNotFoundInfException extends InfrastructureException {
    readonly code = "MULTIPLEX_ENTITY_NOT_FOUND";
    readonly statusCode = HttpStatus.NOT_FOUND;

    constructor(multiplexId: string) {
        super(`Multiplex entity ${multiplexId} not found in database`);
    }
}

export class MultiplexDeleteRestrictedInfException extends InfrastructureException {
    readonly code = "MULTIPLEX_DELETE_RESTRICTED";
    readonly statusCode = HttpStatus.CONFLICT;

    constructor(multiplexId: string) {
        super(`Cannot delete multiplex ${multiplexId} because it has dependent auditoriums`);
    }
}
