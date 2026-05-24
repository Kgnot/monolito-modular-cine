import { Body, Controller, Post } from '@nestjs/common';
import { createApiResponse, createApiError } from '../../../shared/infrastructure/http/api.helper';
import { RedeemRewardRequest } from '../api/dto/redeemReward.request';
import { RedeemRewardUseCase } from '../service/usecases/redeemReward.usecase';

@Controller('redemptions')
export class RedemptionController {
  constructor(private readonly redeemUseCase: RedeemRewardUseCase) {}

  @Post()
  async redeem(@Body() body: RedeemRewardRequest) {
    try {
      const res = await this.redeemUseCase.execute(body as any);
      if (res.isError()) return createApiError('REDEEM_FAILED', res.getError().message, 400);
      return createApiResponse({ success: true });
    } catch (err: any) {
      return createApiError('REDEEM_ERROR', err.message || 'Internal error', 500);
    }
  }
}
