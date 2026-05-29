export interface ErrorDetail {
    field?: string; // field that caused the error, if applicable
    message: string; // error message
    code?: string; // optional error code for easier identification 
}

export interface ApiErrorResponse {
    success: false;
    error: {
        code: string;              // Código único del error
        message: string;           // Mensaje principal
        statusCode: number;        // HTTP status code
        details?: ErrorDetail[];   // Detalles adicionales (validación, etc)
        timestamp: string;         // Cuándo ocurrió el error
    };
}

export class ApiErrorBuilder {
    private response: ApiErrorResponse = {
        success: false,
        error: {
            code: "INTERNAL_SERVER_ERROR",
            message: "An unexpected error occurred",
            statusCode: 500,
            timestamp: new Date().toISOString(),
        },
    };

    public setCode(code: string): this {
        this.response.error.code = code;
        return this;
    }

    public setMessage(message: string): this {
        this.response.error.message = message;
        return this;
    }

    public setStatusCode(statusCode: number): this {
        this.response.error.statusCode = statusCode;
        return this;
    }

    public addDetail(message: string, field?: string, code?: string): this {
        if (!this.response.error.details) {
            this.response.error.details = [];
        }
        this.response.error.details.push({ message, field, code });
        return this;
    }

    public addDetails(details: ErrorDetail[]): this {
        if (!this.response.error.details) {
            this.response.error.details = [];
        }
        this.response.error.details.push(...details);
        return this;
    }

    public build(): ApiErrorResponse {
        return this.response;
    }
}