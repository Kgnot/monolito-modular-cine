import { Result } from '@shared/utils/Result';
import { SnackOrderEntity } from '../../entity/SnackOrder.entity';

export interface SnackOrderRepository {
  save(order: SnackOrderEntity): Promise<Result<SnackOrderEntity>>;
  deleteById(id: string): Promise<Result<void>>;
  findById(id: string): Promise<Result<SnackOrderEntity>>;
  findAll(): Promise<Result<SnackOrderEntity[]>>;
  findByStatus(statusId: number): Promise<Result<SnackOrderEntity[]>>;
  findByMultiplexId(multiplexId: string): Promise<Result<SnackOrderEntity[]>>;
}
