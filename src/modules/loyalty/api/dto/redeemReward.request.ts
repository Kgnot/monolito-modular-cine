import { IsString, IsNotEmpty } from 'class-validator';

export class RedeemRewardRequest {
  @IsString()
  @IsNotEmpty()
  customerId!: string;

  @IsString()
  @IsNotEmpty()
  rewardCode!: string;
}
