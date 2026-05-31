import { CustomerDto, CreateCustomerDto } from '../service/dto/customer.dto';
import { RedeemablePointDto, AddPointsDto } from '../service/dto/redeemablePoint.dto';
import { RewardDto, CreateRewardDto, UpdateRewardDto } from '../service/dto/reward.dto';
import { RedemptionDto, RedeemRewardDto } from '../service/dto/redemption.dto';

export interface LoyaltyApi {
  // Customers
  // createCustomer(dto: CreateCustomerDto): Promise<CustomerDto>;
  findCustomerById(id: string): Promise<CustomerDto>;
  findCustomerByUserId(userId: string): Promise<CustomerDto>;

  // Points
  addPoints(dto: AddPointsDto): Promise<RedeemablePointDto>;
  findAvailablePoints(customerId: string): Promise<RedeemablePointDto[]>;

  // Rewards
  findActiveRewards(): Promise<RewardDto[]>;
  findRewardById(id: number): Promise<RewardDto>;
  createReward(dto: CreateRewardDto): Promise<RewardDto>;
  updateReward(id: number, dto: UpdateRewardDto): Promise<RewardDto>;

  // Redemptions
  redeemReward(dto: RedeemRewardDto): Promise<RedemptionDto>;
  findRedemptionsByCustomer(customerId: string): Promise<RedemptionDto[]>;
}

export const LOYALTY_API_TOKEN = Symbol('LoyaltyApi');
