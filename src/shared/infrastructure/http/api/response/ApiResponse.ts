import { CursorInfo, PaginationInfo, PaginationOption } from "./cursor-pagination";

export interface ApiResponse<T = any> {
    success: true;
    data: T;
    metadata?: {
        timestamp: string;
        pagination?: PaginationOption;
        [key: string]: any; // Permits adding additional metadata
    };
}

export class ApiResponseBuilder<T> {
    private response: ApiResponse<T> = {
        success: true,
        data: undefined as any,
        metadata: {
            timestamp: new Date().toISOString(),
        },
    };

    public setData(data: T): this {
        this.response.data = data;
        return this;
    }

    public setPaginationInfo(
        page: number,
        pageSize: number,
        totalItems: number
    ): this {
        const totalPages = Math.ceil(totalItems / pageSize);
        const pagination: PaginationInfo = {
            page,
            pageSize,
            totalItems,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1,
        };
        if (!this.response.metadata) {
            this.response.metadata = { timestamp: new Date().toISOString() };
        }
        this.response.metadata.pagination = pagination;
        return this;
    }

    public setCursorInfo(
        cursor: string | null,
        previousCursor: string | null,
        hasNextPage: boolean,
        hasPreviousPage: boolean = false
    ): this {
        const pagination: CursorInfo = {
            cursor,
            previousCursor,
            hasNextPage,
            hasPreviousPage,
        };
        if (!this.response.metadata) {
            this.response.metadata = { timestamp: new Date().toISOString() };
        }
        this.response.metadata.pagination = pagination;
        return this;
    }

    public setMetadata(key: string, value: any): this {
        if (!this.response.metadata) {
            this.response.metadata = { timestamp: new Date().toISOString() };
        }
        this.response.metadata[key] = value;
        return this;
    }

    public build(): ApiResponse<T> {
        return this.response;
    }
}