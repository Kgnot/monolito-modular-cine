import { HttpStatus } from "@nestjs/common";

export abstract class MultiplexException extends Error {
    abstract readonly code: string;
    abstract readonly statusCode: number;

    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class MultiplexIdException extends MultiplexException {
    readonly code = "INVALID_MULTIPLEX_ID";
    readonly statusCode = HttpStatus.BAD_REQUEST;

    constructor(message: string = "MultiplexId is invalid") {
        super(message);
    }
}

export class MultiplexNotFoundException extends MultiplexException {
    readonly code = "MULTIPLEX_NOT_FOUND";
    readonly statusCode = HttpStatus.NOT_FOUND;

    constructor(multiplexId: string) {
        super("Multiplex with id " + multiplexId + " not found");
    }
}

export class MultiplexCapacityException extends MultiplexException {
    readonly code = "INVALID_MULTIPLEX_CAPACITY";
    readonly statusCode = HttpStatus.BAD_REQUEST;

    constructor(message: string = "Multiplex capacity is invalid") {
        super(message);
    }
}
