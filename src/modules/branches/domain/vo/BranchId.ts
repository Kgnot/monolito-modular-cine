import { Result } from "@shared/utils/Result";
import { BranchIdException } from "../error/BranchException";

export class BranchId {
    private constructor(public value: string) { }

    public static hydrate(value: string): Result<BranchId> {
        if (!value) return Result.error(new BranchIdException("BranchId cannot be empty"));
        if (value.length !== 36) return Result.error(new BranchIdException("BranchId must be a valid UUID"));
        return Result.ok(new BranchId(value));
    }

    public static create(): BranchId {
        const value = crypto.randomUUID(); // create a unique identifier for the branch
        return new BranchId(value);
    }
}