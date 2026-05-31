export interface RedemptionDetailDto {
  id: string;
  redeemablePointsId: string;
  pointsUsed: number;
}

export interface RedemptionDto {
  id: string;
  customerId: string;
  rewardId: number;
  branchId: string;
  externalRef?: string;
  redeemedAt: Date;
  details: RedemptionDetailDto[];
}

export interface RedeemRewardDto {
  customerId: string;
  rewardId: number;
  branchId: string;
  externalRef?: string;
}
