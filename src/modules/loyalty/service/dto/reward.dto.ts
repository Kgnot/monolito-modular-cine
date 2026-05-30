export interface RewardDto {
  id: number;
  code: string;
  name: string;
  pointsCost: number;
  isActive: boolean;
}

export interface CreateRewardDto {
  code: string;
  name: string;
  pointsCost: number;
}

export interface UpdateRewardDto {
  name?: string;
  pointsCost?: number;
  isActive?: boolean;
}
