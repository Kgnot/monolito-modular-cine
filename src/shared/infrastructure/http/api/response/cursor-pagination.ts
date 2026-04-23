/**
 * Information about the cursor-based pagination of an API response.
 */
export interface CursorInfo {
    cursor: string | null;
    previousCursor: string | null;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
}

/**
 * Information about pagination for API responses.
 */
export interface PaginationInfo {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
}

export type PaginationOption = PaginationInfo | CursorInfo | undefined;

