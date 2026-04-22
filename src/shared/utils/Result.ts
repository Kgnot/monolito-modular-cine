export class Result<T> {

    private readonly success: boolean;
    private readonly value?: T
    private readonly error?: Error;

    private constructor(success: boolean, value?: T, error?: Error) {
        this.success = success;
        this.value = value;
        this.error = error;
    }

    public static ok<U>(value: U): Result<U> {
        return new Result<U>(true, value);
    }

    public static error<U>(error: Error): Result<U> {
        return new Result<U>(false, undefined, error);
    }


    // methdos to checking state
    isSuccess(): boolean {
        return this.success;
    }

    isError(): boolean {
        return !this.success;
    }

    getValue(): T {
        if (!this.success) {
            throw new Error("Cannot get the value of an error result.");
        }
        return this.value as T;
    }

    getError(): Error {
        if (this.success) {
            throw new Error("Cannot get the error of a success result.");
        }
        return this.error as Error;
    }

}