export class MultiplexId {
    private constructor(public value: string) { }

    public static create(): MultiplexId {
        const value = crypto.randomUUID();
        return new MultiplexId(value);
    }
}