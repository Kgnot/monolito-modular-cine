import { SnackEntity } from "../../entity/Snack.entity";
import { Result } from "@/shared/utils/Result";

export interface SnackRepository {
  findById(id: string): Promise<Result<SnackEntity>>;
  findAll(): Promise<Result<SnackEntity[]>>;
  findByCategory(category: string): Promise<Result<SnackEntity[]>>;
}