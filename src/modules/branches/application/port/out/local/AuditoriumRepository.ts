import { Auditorium } from "@/modules/branches/domain/Auditorium";
import { Result } from "@shared/utils/Result";

export interface AuditoriumRepository {
    save(auditorium: Auditorium): Promise<Result<void>>;
    findById(auditoriumId: string): Promise<Result<Auditorium>>;
    findByMultiplex(multiplexId: string): Promise<Result<Auditorium[]>>;
    findByBranch(branchId: string): Promise<Result<Auditorium[]>>;
    delete(auditoriumId: string): Promise<Result<void>>;
}

// implement in infrastructure/persistence following the pattern of other repositories
