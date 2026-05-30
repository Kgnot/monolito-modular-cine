export interface RedeemablePointDto {
  id: string;
  customerId: string;
  pointsEarned: number;
  pointsAvailable: number;
  earnedAt: Date;
  expiresAt: string;
}

export interface AddPointsDto {
  customerId: string;
  pointsEarned: number;
  expiresAt: string;
}
