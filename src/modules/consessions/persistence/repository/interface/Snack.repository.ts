import { SnackEntity } from '../../entity/Snack.entity';
import { Result } from '@/shared/utils/Result';

export interface SnackRepository {
  save(snack: SnackEntity): Promise<Result<SnackEntity>>;
  deleteById(id: string): Promise<Result<void>>;
  findById(id: string): Promise<Result<SnackEntity>>;
  findAll(): Promise<Result<SnackEntity[]>>;
  findByCategory(category: string): Promise<Result<SnackEntity[]>>;
  findByName(name: string): Promise<Result<SnackEntity[]>>;
}
