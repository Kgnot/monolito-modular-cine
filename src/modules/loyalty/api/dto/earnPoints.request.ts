export class EarnPointsRequest {
  customerId!: string;
  points!: number;
  expiresAt?: string; // ISO date
  origin?: string;
}
