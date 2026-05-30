import { Injectable } from '@nestjs/common';
import { LoyaltyApi } from '@modules/loyalty/api';
import { CreateRewardRequest } from '../dto/createReward.request';
import { EarnPointsRequest } from '../dto/earnPoints.request';
import { RedeemRewardRequest } from '../dto/redeemReward.request';
import {
  CancelRedemptionResponseDto,
  CustomerResponseDto,
  EarnPointsResponseDto,
  PointsBalanceResponseDto,
  RedeemRewardResponseDto,
  RewardResponseDto,
} from '../dto/responses.dto';
import { LoyaltyMapper } from '@modules/loyalty/service/loyalty.mapper';
import { LoyaltyService } from '@modules/loyalty/service';

@Injectable()
export class LoyaltyApiImpl implements LoyaltyApi {
  constructor(private readonly loyaltyService: LoyaltyService) {}

  async earnPoints(dto: EarnPointsRequest): Promise<EarnPointsResponseDto> {
    const result = await this.loyaltyService.earnPoints(dto.customerId, dto.points, dto.expiresAt, dto.origin);
    if (result.isError()) throw result.getError();
    return {
      success: true,
      pointsEarned: dto.points,
      expiresAt: dto.expiresAt,
      timestamp: new Date().toISOString(),
    };
  }

  async getCustomerPointsBalance(customerId: string): Promise<PointsBalanceResponseDto> {
    const result = await this.loyaltyService.getCustomerPointsBalance(customerId);
    if (result.isError()) throw result.getError();
    return {
      balance: result.getValue(),
      timestamp: new Date().toISOString(),
    };
  }

  async redeemReward(dto: RedeemRewardRequest): Promise<RedeemRewardResponseDto> {
    const result = await this.loyaltyService.redeemReward(dto.customerId, dto.rewardCode);
    if (result.isError()) throw result.getError();
    const reward = await this.loyaltyService.getRewardByCode(dto.rewardCode);
    return {
      success: true,
      rewardCode: dto.rewardCode,
      pointsConsumed: reward?.pointsCost ?? 0,
      redemptionId: undefined,
      timestamp: new Date().toISOString(),
    };
  }

  async cancelRedemption(redemptionId: string): Promise<CancelRedemptionResponseDto> {
    const result = await this.loyaltyService.cancelRedemption(redemptionId);
    if (result.isError()) throw result.getError();
    return {
      success: true,
      redemptionId,
      message: 'Redemption cancelled and points restored',
      timestamp: new Date().toISOString(),
    };
  }

  async createReward(dto: CreateRewardRequest): Promise<RewardResponseDto> {
    const reward = await this.loyaltyService.createReward(dto);
    return LoyaltyMapper.toRewardDto(reward);
  }

  async getRewardByCode(code: string): Promise<RewardResponseDto | null> {
    const reward = await this.loyaltyService.getRewardByCode(code);
    return reward ? LoyaltyMapper.toRewardDto(reward) : null;
  }

  async getCustomerById(customerId: string): Promise<CustomerResponseDto | null> {
    const customer = await this.loyaltyService.getCustomerById(customerId);
    return customer ? LoyaltyMapper.toCustomerDto(customer) : null;
  }
}





