import { Body, Controller, Post } from '@nestjs/common';
import { createApiResponse, createApiError } from '../../../shared/infrastructure/http/api.helper';
import { EarnPointsRequest } from '../api/dto/earnPoints.request';
import { EarnPointsUseCase } from '../service/usecases/earnPoints.usecase';

@Controller('points')
export class PointsController {
  constructor(private readonly earnPoints: EarnPointsUseCase) {}

  /**
   * Award loyalty points to a customer
   * @param body - EarnPointsRequest with customerId, points, optional origin and expiresAt
   * @returns Success response with batch details
   * @example POST /points/earn
   * {
   *   "customerId": "550e8400-e29b-41d4-a716-446655440000",
   *   "points": 100,
   *   "origin": "ticket_purchase",
   *   "expiresAt": "2026-08-24T00:00:00Z"
   * }
   */
  @Post('earn')
  async earn(@Body() body: EarnPointsRequest) {
    try {
      const res = await this.earnPoints.execute(body as any);
      if (res.isError()) return createApiError('EARN_POINTS_FAILED', res.getError().message, 400);
      return createApiResponse({ success: true });
    } catch (err: any) {
      return createApiError('EARN_POINTS_ERROR', err.message || 'Internal error', 500);
    }
  }
}
