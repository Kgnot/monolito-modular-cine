import { SnackInventoryEntity } from "../../entity/SnackInventory.entity";
import { Result } from "@/shared/utils/Result";

export interface SnackInventoryRepository {
  findById(id: string): Promise<Result<SnackInventoryEntity>>;
  findBySnack(snackId: string): Promise<Result<SnackInventoryEntity[]>>;
  save(inventory: SnackInventoryEntity): Promise<Result<SnackInventoryEntity>>;
}