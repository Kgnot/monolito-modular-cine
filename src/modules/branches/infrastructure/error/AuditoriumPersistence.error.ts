import { HttpStatus } from "@nestjs/common";
import { InfrastructureException } from "./InfrastructurePersistence.error";

export class AuditoriumStatusNotFoundInfraException extends InfrastructureException {
    readonly code = "AUDITORIUM_STATUS_NOT_FOUND";
    readonly statusCode = HttpStatus.INTERNAL_SERVER_ERROR;

    constructor(statusCode: string) {
        super(`Auditorium status ${statusCode} not found in database`);
    }
}

export class AuditoriumEntityNotFoundInfException extends InfrastructureException {
    readonly code = "AUDITORIUM_ENTITY_NOT_FOUND";
    readonly statusCode = HttpStatus.INTERNAL_SERVER_ERROR;

    constructor(auditoriumId: string) {
        super(`Auditorium entity ${auditoriumId} not found in database`);
    }
}
