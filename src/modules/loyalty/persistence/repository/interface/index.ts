export const LOYALTY_REPOSITORY_FACTORY = 'LOYALTY_REPOSITORY_FACTORY';

export const CUSTOMER_REPOSITORY = 'CUSTOMER_REPOSITORY';
export const REDEEMABLE_POINT_REPOSITORY = 'REDEEMABLE_POINT_REPOSITORY';
export const REWARD_REPOSITORY = 'REWARD_REPOSITORY';
export const REDEMPTION_REPOSITORY = 'REDEMPTION_REPOSITORY';
export const REDEMPTION_DETAIL_REPOSITORY = 'REDEMPTION_DETAIL_REPOSITORY';

export interface CustomerRepository {
  findById(id: string): Promise<any | null>;
}

export interface RedeemablePointRepository {
  findByCustomerId(customerId: string): Promise<any[]>;
  save(point: any): Promise<any>;
}

export interface RewardRepository {
  findById(id: number): Promise<any | null>;
  findByCode(code: string): Promise<any | null>;
  save(reward: any): Promise<any>;
}
