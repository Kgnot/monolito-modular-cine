import { Multiplex } from "@/modules/branches/domain/Multiplex";
import { Result } from "@shared/utils/Result";

// interface to implement this repository
export interface MultiplexRepository {
    save(multiplex: Multiplex): Promise<Result<void>>;
    findById(multiplexId: string): Promise<Result<Multiplex>>;
    delete(multiplexId: string): Promise<Result<void>>;
    findByBranch(branchId: string): Promise<Result<Multiplex[]>>;
    findAll(): Promise<Result<Multiplex[]>>;
}