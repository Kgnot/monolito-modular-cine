import { SnackOrderItemEntity } from "../../entity/SnackOrderItem.entity";
import { Result } from "@/shared/utils/Result";

export interface SnackOrderItemRepository {
  findByOrderId(orderId: string): Promise<Result<SnackOrderItemEntity[]>>;
  save(item: SnackOrderItemEntity): Promise<Result<SnackOrderItemEntity>>;
}