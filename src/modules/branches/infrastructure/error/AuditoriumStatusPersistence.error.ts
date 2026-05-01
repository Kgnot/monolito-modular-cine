import { HttpStatus } from "@nestjs/common";
import { InfrastructureException } from "./InfrastructurePersistence.error";

export class AuditoriumStatusEntityNotFoundInfException extends InfrastructureException {
    readonly code = "AUDITORIUM_STATUS_ENTITY_NOT_FOUND";
    readonly statusCode = HttpStatus.NOT_FOUND;

    constructor(statusCode: string) {
        super(`Auditorium status entity ${statusCode} not found in database`);
    }
}
