import { Seat } from "@/modules/branches/domain/Seat";
import { Result } from "@shared/utils/Result";

export interface SeatRepository {
    save(seat: Seat, auditoriumId: string): Promise<Result<void>>;
    findByAuditorium(auditoriumId: string): Promise<Result<Seat[]>>;
    findByLocation(auditoriumId: string, column: number, row: string): Promise<Result<Seat | null>>;
    delete(auditoriumId: string, column: number, row: string): Promise<Result<void>>;
    //batch
    findByIds(seatIds: string[]): Promise<Result<Seat[]>>;

}
