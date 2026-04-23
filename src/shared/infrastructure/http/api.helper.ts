import { ApiErrorResponse, ErrorDetail } from "./api/error/ApiError";
import { ApiResponse, ApiResponseBuilder } from "./api/response/ApiResponse";

/**
 * Creates a new API response with the specified data.
 * @param data The data to include in the API response.
 * @returns The created API response.
 */
export function createApiResponse<T>(data: T): ApiResponse<T> {
    return {
        success: true,
        data,
        metadata: {
            timestamp: new Date().toISOString(),
        },
    };
}

/**
 * Creates a new paginated API response with the specified data and pagination information.
 * @param data The data to include in the API response.
 * @param page The current page number.
 * @param pageSize The number of items per page.
 * @param totalItems The total number of items available.
 * @returns The created paginated API response.
 */
export function createPaginatedResponse<T>(
    data: T,
    page: number,
    pageSize: number,
    totalItems: number
): ApiResponse<T> {
    return new ApiResponseBuilder<T>()
        .setData(data)
        .setPaginationInfo(page, pageSize, totalItems)
        .build();
}

/**
 * Creates a new cursor-based API response with the specified data and cursor information.
 * @param data The data to include in the API response.
 * @param cursor The cursor for the next page.
 * @param previousCursor The cursor for the previous page.
 * @param hasNextPage Whether there is a next page available.
 * @returns The created cursor-based API response.
 */
export function createCursorResponse<T>(
    data: T,
    cursor: string | null,
    previousCursor: string | null = null,
    hasNextPage: boolean = false
): ApiResponse<T> {
    return new ApiResponseBuilder<T>()
        .setData(data)
        .setCursorInfo(cursor, previousCursor, hasNextPage)
        .build();
}

// ------------- Error section ----------------
/**
 * Factory for creating a generic API error response with a specific code, message, and HTTP status code.
 */
export function createApiError(
    code: string,
    message: string,
    statusCode: number = 500
): ApiErrorResponse {
    return {
        success: false,
        error: {
            code,
            message,
            statusCode,
            timestamp: new Date().toISOString(),
        },
    };
}

/**
 * Factory for validation errors, which includes details about the specific validation issues.
 */
export function createValidationError(
    details: ErrorDetail[],
    message: string = "Validation failed"
): ApiErrorResponse {
    return {
        success: false,
        error: {
            code: "VALIDATION_ERROR",
            message,
            statusCode: 400,
            details,
            timestamp: new Date().toISOString(),
        },
    };
}

/**
 * Factory for not found errors.
 */
export function createNotFoundError(
    resource: string,
    id: string
): ApiErrorResponse {
    return {
        success: false,
        error: {
            code: "RESOURCE_NOT_FOUND",
            message: `${resource} with id ${id} not found`,
            statusCode: 404,
            timestamp: new Date().toISOString(),
        },
    };
}

/**
 * Factory for unauthorized errors.
 */
export function createUnauthorizedError(
    message: string = "Unauthorized"
): ApiErrorResponse {
    return {
        success: false,
        error: {
            code: "UNAUTHORIZED",
            message,
            statusCode: 401,
            timestamp: new Date().toISOString(),
        },
    };
}

/**
 * Factory for forbidden errors.
 */
export function createForbiddenError(
    message: string = "Forbidden"
): ApiErrorResponse {
    return {
        success: false,
        error: {
            code: "FORBIDDEN",
            message,
            statusCode: 403,
            timestamp: new Date().toISOString(),
        },
    };
}