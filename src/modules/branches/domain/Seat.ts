import { Result } from "@/shared/utils/Result";

export class Seat {
    private constructor(
        public column: number, // e.g., 1, 2, 3, etc.
        public row: string // e.g., 'A', 'B', 'C', etc.
    ) {
    }

    public static create(column: number, row: string): Result<Seat> {
        // Validate column and row
        if (column < 1) {
            return Result.error<Seat>(new Error("Column must be greater than 0"));
        }
        // validate that row is a single uppercase letter
        if (!/^[A-Z]$/.test(row)) {
            return Result.error<Seat>(new Error("Row must be a single uppercase letter (A-Z)"));
        }

        return Result.ok<Seat>(new Seat(column, row));
    }
}