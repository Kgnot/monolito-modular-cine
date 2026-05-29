import { Result } from "@shared/utils/Result";

export interface AuditoriumStatusRepository {
    findByCode(code: string): Promise<Result<{ id: number; code: string } | null>>;
    findAll(): Promise<Result<{ id: number; code: string }[]>>;
}
