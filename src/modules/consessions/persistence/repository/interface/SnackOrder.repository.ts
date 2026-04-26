import { Result } from "@shared/utils/Result";
import { SnackOrderEntity } from "../../entity/SnackOrder.entity";

export interface SnackOrderRepository {
  findById(id: string): Promise<Result<SnackOrderEntity>>;
  findAll(): Promise<Result<SnackOrderEntity[]>>;
  findByStatus(statusId: number): Promise<Result<SnackOrderEntity[]>>;
  save(order: SnackOrderEntity): Promise<Result<SnackOrderEntity>>;
}