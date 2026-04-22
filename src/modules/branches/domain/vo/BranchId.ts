export class BranchId {
    private constructor(public value: string) { }

    public static create(): BranchId {
        const value = crypto.randomUUID(); // create a unique identifier for the branch
        return new BranchId(value);
    }
}