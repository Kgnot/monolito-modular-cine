import { HttpStatus } from "@nestjs/common";

export abstract class AuditoriumException extends Error {
    abstract readonly code: string;
    abstract readonly statusCode: number;

    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class AuditoriumIdException extends AuditoriumException {
    readonly code = "INVALID_AUDITORIUM_ID";
    readonly statusCode = HttpStatus.BAD_REQUEST;

    constructor(message: string = "AuditoriumId is invalid") {
        super(message);
    }
}

export class AuditoriumNotFoundException extends AuditoriumException {
    readonly code = "AUDITORIUM_NOT_FOUND";
    readonly statusCode = HttpStatus.NOT_FOUND;

    constructor(auditoriumId: string) {
        super("Auditorium with id " + auditoriumId + " not found");
    }
}

export class AuditoriumStateException extends AuditoriumException {
    readonly code = "INVALID_AUDITORIUM_STATE";
    readonly statusCode = HttpStatus.BAD_REQUEST;

    constructor(message: string = "Auditorium state is invalid") {
        super(message);
    }
}

export class AuditoriumCapacityException extends AuditoriumException {
    readonly code = "INVALID_AUDITORIUM_CAPACITY";
    readonly statusCode = HttpStatus.BAD_REQUEST;

    constructor(message: string = "Auditorium capacity is invalid") {
        super(message);
    }
}
