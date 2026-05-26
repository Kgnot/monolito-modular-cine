import { Body, Controller, Post, Delete, Param } from '@nestjs/common';
import { createApiResponse, createApiError } from '../../../shared/infrastructure/http/api.helper';
import { RedeemRewardRequest } from '../api/dto/redeemReward.request';
import { RedeemRewardUseCase } from '../service/usecases/redeemReward.usecase';
import { CancelRedemptionUseCase } from '../service/usecases/cancelRedemption.usecase';

@Controller('redemptions')
export class RedemptionController {
  constructor(
    private readonly redeemUseCase: RedeemRewardUseCase,
    private readonly cancelUseCase: CancelRedemptionUseCase,
  ) {}

  /**
   * Redeem a reward in exchange for points
   * Atomically consumes points and creates redemption record
   * @param body - RedeemRewardRequest with customerId and rewardCode
   * @returns Redemption transaction details
   * @example POST /redemptions
   * {
   *   "customerId": "550e8400-e29b-41d4-a716-446655440000",
   *   "rewardCode": "MOVIE_TICKET"
   * }
   * @throws 400 if customer not found, reward inactive, or insufficient points
   * @throws 404 if reward not found
   */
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

  /**
   * Cancel/reverse a completed redemption
   * Restores points to the original batches and deletes the redemption record
   * @param id - Redemption ID (UUID)
   * @returns Success confirmation
   * @example DELETE /redemptions/550e8400-e29b-41d4-a716-446655440000
   * @throws 500 if redemption not found or rollback fails
   */
  @Delete(':id')
  async cancel(@Param('id') id: string) {
    try {
      const res = await this.cancelUseCase.execute({ redemptionId: id });
      if (res.isError()) return createApiError('CANCEL_FAILED', res.getError().message, 400);
      return createApiResponse({ success: true, message: 'Redemption cancelled and points restored' });
    } catch (err: any) {
      return createApiError('CANCEL_ERROR', err.message || 'Internal error', 500);
    }
  }
}
