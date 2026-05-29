import { Result } from "@shared/utils/Result";
import { InfrastructureException, RepositoryPersistenceUnexpectedInfException } from "../error/InfrastructurePersistence.error";

export abstract class BaseRepositoryImpl {
    protected async tryCatch<T>(fn: () => Promise<T>): Promise<Result<T>> {
        try {
            return Result.ok(await fn());
        } catch (err) {
            if (err instanceof InfrastructureException) {
                return Result.error(err);
            }

            if (err instanceof Error && "code" in err && "statusCode" in err) {
                return Result.error(err);
            }

            return Result.error(
                new RepositoryPersistenceUnexpectedInfException(
                    err instanceof Error ? err.message : "Unexpected persistence error"
                )
            );
        }
    }
}