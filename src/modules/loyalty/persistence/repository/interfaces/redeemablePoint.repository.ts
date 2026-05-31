import { RedeemablePoint } from '../../entity/redeemablePoint.entity';

export interface RedeemablePointRepository {
  save(point: RedeemablePoint): Promise<RedeemablePoint>;
  findById(id: string): Promise<RedeemablePoint | null>;
  findByCustomerId(customerId: string): Promise<RedeemablePoint[]>;
  findAvailableByCustomerId(customerId: string): Promise<RedeemablePoint[]>;
  findAll(): Promise<RedeemablePoint[]>;
  delete(id: string): Promise<void>;
}

export const REDEEMABLE_POINT_REPOSITORY_TOKEN = Symbol('RedeemablePointRepository');
