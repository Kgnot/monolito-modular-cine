import { CreateRewardRequest } from './dto/createReward.request';
import { EarnPointsRequest } from './dto/earnPoints.request';
import { RedeemRewardRequest } from './dto/redeemReward.request';
import {
  CancelRedemptionResponseDto,
  CustomerResponseDto,
  EarnPointsResponseDto,
  PointsBalanceResponseDto,
  RedeemRewardResponseDto,
  RewardResponseDto,
} from './dto/responses.dto';

export const LOYALTY_API = 'LOYALTY_API';
export const LOYALTY_API_TOKEN = LOYALTY_API;

export interface LoyaltyApi {
  earnPoints(dto: EarnPointsRequest): Promise<EarnPointsResponseDto>;
  getCustomerPointsBalance(customerId: string): Promise<PointsBalanceResponseDto>;
  redeemReward(dto: RedeemRewardRequest): Promise<RedeemRewardResponseDto>;
  cancelRedemption(redemptionId: string): Promise<CancelRedemptionResponseDto>;
  createReward(dto: CreateRewardRequest): Promise<RewardResponseDto>;
  getRewardByCode(code: string): Promise<RewardResponseDto | null>;
  getCustomerById(customerId: string): Promise<CustomerResponseDto | null>;
}



