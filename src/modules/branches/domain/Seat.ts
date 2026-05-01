import { Result } from "@/shared/utils/Result";
import { SeatType, SeatTypeEnum } from "./vo/SeatType";
import { SeatLocationException } from "./error/SeatException";

export class Seat {
    private constructor(
        public column: number, // e.g., 1, 2, 3, etc.
        public row: string, // e.g., 'A', 'B', 'C', etc.
        public seatType: SeatType
    ) {
    }

    public static create(column: number, row: string, type?: SeatType): Result<Seat> {
        // Validate column and row
        if (column < 1) {
            return Result.error<Seat>(new SeatLocationException("Column must be greater than 0"));
        }
        // validate that row is a single uppercase letter
        if (!/^[A-Z]$/.test(row)) {
            return Result.error<Seat>(new SeatLocationException("Row must be a single uppercase letter (A-Z)"));
        }
        // if no type is provided, default to REGULAR
        if (!type) {
            type = SeatType.create(SeatTypeEnum.REGULAR);
        }

        return Result.ok<Seat>(new Seat(column, row, type));
    }
    // Rehydrate a seat from persisted data
    public static rehydrate(column: number, row: string, type: SeatType): Result<Seat> {
        return Result.ok<Seat>(new Seat(column, row, type));
    }
}