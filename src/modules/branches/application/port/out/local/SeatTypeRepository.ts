import { Result } from "@shared/utils/Result";
import { SeatType } from "@/modules/branches/domain/vo/SeatType";

export interface SeatTypeRepository {
    findByName(name: string): Promise<Result<SeatType | null>>;
    findAll(): Promise<Result<SeatType[]>>;
    findById(id: number): Promise<Result<SeatType | null>>;
    save(seatType: SeatType): Promise<Result<SeatType>>;
    delete(id: number): Promise<Result<void>>;
}
