export abstract class DomainException extends Error {
    abstract readonly code: string;
    abstract readonly statusCode: number;

    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, DomainException.prototype);
    }
}