import { HttpStatus } from "@nestjs/common";
import { InfrastructureException } from "./InfrastructurePersistence.error";

export class SeatEntityNotFoundInfException extends InfrastructureException {
    readonly code = "SEAT_ENTITY_NOT_FOUND";
    readonly statusCode = HttpStatus.NOT_FOUND;

    constructor(column: number, row: string, auditoriumId?: string) {
        super(`Seat entity ${column}${row}${auditoriumId ? ` in auditorium ${auditoriumId}` : ""} not found in database`);
    }
}

export class SeatTypeEntityNotFoundInfException extends InfrastructureException {
    readonly code = "SEAT_TYPE_ENTITY_NOT_FOUND";
    readonly statusCode = HttpStatus.INTERNAL_SERVER_ERROR;

    constructor(type: string) {
        super(`Seat type entity ${type} not found in database`);
    }
}
