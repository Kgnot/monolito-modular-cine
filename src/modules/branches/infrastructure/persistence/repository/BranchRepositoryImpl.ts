import { BranchRepository } from "@/modules/branches/application/port/in/BranchRepository";
import { Branch } from "@/modules/branches/domain/Branch";
import { Result } from "@shared/utils/Result";

export class BranchRepositoryImpl implements BranchRepository {
    private branches: Map<string, Branch> = new Map();

    async save(branch: Branch): Promise<Result<void>> {
        this.branches.set(branch.id.value, branch);
        return Result.ok(undefined);
    }

    async findById(id: string): Promise<Result<Branch>> {
        const branch = this.branches.get(id);
        if (!branch) {
            return Result.error(new Error("Branch not found"));
        }
        return Result.ok(branch);
    }
}