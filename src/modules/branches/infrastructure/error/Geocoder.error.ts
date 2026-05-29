export class GeocoderException extends Error {
    constructor(message: string, public readonly status: number) {
        super(message);
        this.name = 'GeocoderException';
        this.status = status;
    }
}