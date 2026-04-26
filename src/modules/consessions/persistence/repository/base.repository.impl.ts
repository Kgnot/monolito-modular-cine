import { Result } from "@shared/utils/Result";

export abstract class BaseRepositoryImpl {
    protected async tryCatch<T>(fn: () => Promise<T>): Promise<Result<T>> {
        try {
            return Result.ok(await fn());
        } catch (err) {
            return Result.error(err as Error);
        }
    }
}