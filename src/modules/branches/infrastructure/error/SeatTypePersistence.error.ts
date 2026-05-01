import { HttpStatus } from "@nestjs/common";
import { InfrastructureException } from "./InfrastructurePersistence.error";

export class SeatTypePersistenceInfException extends InfrastructureException {
    readonly code = "SEAT_TYPE_PERSISTENCE_ERROR";
    readonly statusCode = HttpStatus.INTERNAL_SERVER_ERROR;

    constructor(message = "Seat type persistence error") {
        super(message);
    }
}
