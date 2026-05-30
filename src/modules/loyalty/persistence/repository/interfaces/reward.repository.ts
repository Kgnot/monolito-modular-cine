import { Reward } from '../../entity/reward.entity';

export interface RewardRepository {
  save(reward: Reward): Promise<Reward>;
  findById(id: number): Promise<Reward | null>;
  findByCode(code: string): Promise<Reward | null>;
  findAll(): Promise<Reward[]>;
  findAllActive(): Promise<Reward[]>;
  delete(id: number): Promise<void>;
}

export const REWARD_REPOSITORY_TOKEN = Symbol('RewardRepository');
