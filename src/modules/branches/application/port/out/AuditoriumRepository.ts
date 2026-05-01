import { Auditorium } from "@/modules/branches/domain/Auditorium";
import { Result } from "@shared/utils/Result";

export interface AuditoriumRepository {
    save(auditorium: Auditorium): Promise<Result<void>>;
    findById(auditoriumId: string): Promise<Result<Auditorium>>;
}

// implement in infrastructure/persistence following the pattern of other repositories
