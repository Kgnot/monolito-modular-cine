import { Redemption } from '../../entity/redemption.entity';

export interface RedemptionRepository {
  save(redemption: Redemption): Promise<Redemption>;
  findById(id: string): Promise<Redemption | null>;
  findByCustomerId(customerId: string): Promise<Redemption[]>;
  findByRewardId(rewardId: number): Promise<Redemption[]>;
  findAll(): Promise<Redemption[]>;
  delete(id: string): Promise<void>;
}

export const REDEMPTION_REPOSITORY_TOKEN = Symbol('RedemptionRepository');
