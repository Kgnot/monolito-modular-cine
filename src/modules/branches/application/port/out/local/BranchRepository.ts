import { Branch } from "@/modules/branches/domain/Branch";
import { Result } from "@shared/utils/Result";
import { BranchApplicationDto } from "../../../dto/BranchApplication.dto";

export interface BranchRepository {
    save(branch: BranchApplicationDto): Promise<Result<void>>;
    findById(id: string): Promise<Result<Branch>>;
    findAll(): Promise<Result<Branch[]>>;
}