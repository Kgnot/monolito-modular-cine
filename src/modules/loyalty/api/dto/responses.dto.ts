export class PointsBalanceResponseDto {
  balance: number;
  timestamp: string;
}

export class EarnPointsResponseDto {
  success: boolean;
  pointsEarned: number;
  expiresAt?: string;
  timestamp: string;
}

export class RedeemRewardResponseDto {
  success: boolean;
  redemptionId?: string;
  rewardCode: string;
  pointsConsumed: number;
  timestamp: string;
}

export class CancelRedemptionResponseDto {
  success: boolean;
  redemptionId: string;
  message: string;
  timestamp: string;
}

export class RewardResponseDto {
  id: number;
  code: string;
  name: string;
  pointsCost: number;
  isActive: boolean;
}

export class CustomerResponseDto {
  id: string;
  userId: string;
  isActive: boolean;
  createdAt: string;
}

export class RedeemablePointResponseDto {
  id: string;
  customerId: string;
  pointsEarned: number;
  pointsAvailable: number;
  earnedAt: string;
  expiresAt: string;
}

export class RedemptionResponseDto {
  id: string;
  customerId: string;
  rewardId: number;
  branchId: string;
  externalRef?: string;
  redeemedAt: string;
  details?: RedemptionDetailResponseDto[];
}

export class RedemptionDetailResponseDto {
  id: string;
  redemptionId: string;
  redeemablePointsId: string;
  pointsUsed: number;
}
