// src/modules/branches/domain/vo/MultiplexId.ts
import { Result } from "@shared/utils/Result";

export class MultiplexId {
    private constructor(public value: string) { }

    public static create(): MultiplexId {
        const value = crypto.randomUUID();
        return new MultiplexId(value);
    }

    // rehydratate method to just mapping from db
    public static rehydrate(value: string): Result<MultiplexId> {
        if (!value) return Result.error(new Error("MultiplexId cannot be empty"));
        if (value.length !== 36) return Result.error(new Error("MultiplexId must be a valid UUID"));
        return Result.ok(new MultiplexId(value));
    }
}