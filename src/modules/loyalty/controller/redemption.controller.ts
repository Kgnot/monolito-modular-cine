import { Body, Controller, Post, Delete, Param } from '@nestjs/common';
import { createApiResponse, createApiError } from '@shared/infrastructure/http/api.helper';
import { RedeemRewardRequest } from '../api/dto/redeemReward.request';
import { LoyaltyService } from '@modules/loyalty/service';

@Controller('redemptions')
export class RedemptionController {
  constructor(private readonly loyaltyService: LoyaltyService) {}

  @Post()
  async redeem(@Body() body: RedeemRewardRequest) {
    try {
      const result = await this.loyaltyService.redeemReward(body.customerId, body.rewardCode);
      return createApiResponse(result);
    } catch (err: any) {
      return createApiError('REDEEM_ERROR', err.message || 'Internal error', 500);
    }
  }

  @Delete(':id')
  async cancel(@Param('id') id: string) {
    try {
      const result = await this.loyaltyService.cancelRedemption(id);
      return createApiResponse(result);
    } catch (err: any) {
      return createApiError('CANCEL_ERROR', err.message || 'Internal error', 500);
    }
  }
}
