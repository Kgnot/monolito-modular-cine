import { Body, Controller, Get, Inject, Param, Post } from '@nestjs/common';
import { createApiResponse, createApiError } from '../../../shared/infrastructure/http/api.helper';
import { EarnPointsRequest } from '../api/dto/earnPoints.request';
import { RedeemRewardRequest } from '../api/dto/redeemReward.request';
import { EarnPointsUseCase } from '../service/usecases/earnPoints.usecase';
import { GetCustomerPointsBalanceUseCase } from '../service/usecases/getCustomerPointsBalance.usecase';
import { RedeemRewardUseCase } from '../service/usecases/redeemReward.usecase';

@Controller('loyalty')
export class LoyaltyController {
  constructor(
    private readonly earnPoints: EarnPointsUseCase,
    private readonly getBalance: GetCustomerPointsBalanceUseCase,
    private readonly redeemReward: RedeemRewardUseCase,
  ) {}

  @Post('points/earn')
  async earnPoints(@Body() body: EarnPointsRequest) {
    try {
      const res = await this.earnPoints.execute(body);
      if (res.isError()) return createApiError('EARN_POINTS_FAILED', res.getError().message, 400);
      return createApiResponse({ success: true });
    } catch (err: any) {
      return createApiError('EARN_POINTS_ERROR', err.message || 'Internal error', 500);
    }
  }

  @Get('customers/:id/points')
  async getCustomerPoints(@Param('id') id: string) {
    try {
      const res = await this.getBalance.execute(id);
      if (res.isError()) return createApiError('GET_BALANCE_FAILED', res.getError().message, 400);
      return createApiResponse({ balance: res.getValue() });
    } catch (err: any) {
      return createApiError('GET_BALANCE_ERROR', err.message || 'Internal error', 500);
    }
  }

  @Post('rewards/redeem')
  async redeem(@Body() body: RedeemRewardRequest) {
    try {
      const res = await this.redeemReward.execute(body);
      if (res.isError()) return createApiError('REDEEM_FAILED', res.getError().message, 400);
      return createApiResponse({ success: true });
    } catch (err: any) {
      return createApiError('REDEEM_ERROR', err.message || 'Internal error', 500);
    }
  }
}
