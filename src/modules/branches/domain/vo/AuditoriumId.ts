export class AuditoriumId {
    readonly value: string;
    constructor(value: string) {
        this.value = value;
    }

    public static create(): AuditoriumId {
        return new AuditoriumId(crypto.randomUUID());
    }
}