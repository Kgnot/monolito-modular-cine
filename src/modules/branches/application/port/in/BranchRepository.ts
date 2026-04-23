import { Branch } from "@/modules/branches/domain/Branch";
import { Result } from "@shared/utils/Result";

export interface BranchRepository {
    save(branch: Branch): Promise<Result<void>>;
    findById(id: string): Promise<Result<Branch>>;
}