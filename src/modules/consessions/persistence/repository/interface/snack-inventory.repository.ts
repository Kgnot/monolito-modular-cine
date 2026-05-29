import { SnackInventoryEntity } from '../../entity/SnackInventory.entity';
import { Result } from '@/shared/utils/Result';

export interface SnackInventoryRepository {
  save(inventory: SnackInventoryEntity): Promise<Result<SnackInventoryEntity>>;
  deleteById(id: string): Promise<Result<void>>;
  findById(id: string): Promise<Result<SnackInventoryEntity>>;
  findAll(): Promise<Result<SnackInventoryEntity[]>>;
  findBySnack(snackId: string): Promise<Result<SnackInventoryEntity[]>>;
  findByMultiplex(multiplexId: string): Promise<Result<SnackInventoryEntity[]>>;
  findBySnackAndMultiplex(
    snackId: string,
    multiplexId: string,
  ): Promise<Result<SnackInventoryEntity>>;
}
