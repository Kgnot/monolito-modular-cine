import { Exclude } from 'class-transformer';

export class PointsBalanceResponseDto {
  balance: number;
  timestamp: string;
}

export class EarnPointsResponseDto {
  success: boolean;
  batchId: string;
  pointsEarned: number;
  expiresAt?: string;
  timestamp: string;
}

export class RedeemRewardResponseDto {
  success: boolean;
  redemptionId: string;
  rewardCode: string;
  pointsConsumed: number;
  timestamp: string;
}

export class RewardResponseDto {
  id: number;
  code: string;
  name: string;
  pointsCost: number;
  isActive: boolean;
}
