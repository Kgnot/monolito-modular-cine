export class Result<T> {

    private readonly success: boolean;
    private readonly value?: T
    private readonly error?: Error;
    // to save no critics errors: 
    private readonly errors: Error[];

    private constructor(success: boolean, value?: T, error?: Error, errors: Error[] = []) {
        this.success = success;
        this.value = value;
        this.error = error;
        this.errors = errors;
    }

    public static ok<U>(value: U, errors: Error[] = []): Result<U> {
        return new Result<U>(true, value, undefined, errors);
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
    // getters: 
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
    // get non critical errors
    getErrors(): Error[] {
        return [...this.errors];
    }

}