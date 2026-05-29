import { HttpStatus } from "@nestjs/common";

export abstract class SeatException extends Error {
    abstract readonly code: string;
    abstract readonly statusCode: number;

    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class SeatLocationException extends SeatException {
    readonly code = "INVALID_SEAT_LOCATION";
    readonly statusCode = HttpStatus.BAD_REQUEST;

    constructor(message: string = "Seat location is invalid") {
        super(message);
    }
}

export class SeatNotFoundException extends SeatException {
    readonly code = "SEAT_NOT_FOUND";
    readonly statusCode = HttpStatus.NOT_FOUND;

    constructor(column: number, row: string) {
        super(`Seat at ${column}${row} not found`);
    }
}

export class SeatTypeException extends SeatException {
    readonly code = "INVALID_SEAT_TYPE";
    readonly statusCode = HttpStatus.BAD_REQUEST;

    constructor(message: string = "Seat type is invalid") {
        super(message);
    }
}

export class SeatAlreadyExistsException extends SeatException {
    readonly code = "SEAT_ALREADY_EXISTS";
    readonly statusCode = HttpStatus.CONFLICT;

    constructor(column: number, row: string) {
        super(`Seat at ${column}${row} already exists`);
    }
}
