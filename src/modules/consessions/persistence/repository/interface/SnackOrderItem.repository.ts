import { SnackOrderItemEntity } from '../../entity/SnackOrderItem.entity';
import { Result } from '@/shared/utils/Result';

export interface SnackOrderItemRepository {
  save(item: SnackOrderItemEntity): Promise<Result<SnackOrderItemEntity>>;
  deleteById(id: number, orderId: string): Promise<Result<void>>;
  findById(id: number, orderId: string): Promise<Result<SnackOrderItemEntity>>;
  findAll(): Promise<Result<SnackOrderItemEntity[]>>;
  findByOrderId(orderId: string): Promise<Result<SnackOrderItemEntity[]>>;
  findBySnackId(snackId: string): Promise<Result<SnackOrderItemEntity[]>>;
  findByMultiplexId(multiplexId: string): Promise<Result<SnackOrderItemEntity[]>>;
}
