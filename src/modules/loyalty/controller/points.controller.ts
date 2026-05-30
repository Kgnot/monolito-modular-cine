import { Body, Controller, Post } from '@nestjs/common';
import { createApiResponse, createApiError } from '@shared/infrastructure/http/api.helper';
import { EarnPointsRequest } from '../api/dto/earnPoints.request';
import { LoyaltyService } from '@modules/loyalty/service';

@Controller('points')
export class PointsController {
  constructor(private readonly loyaltyService: LoyaltyService) {}

  @Post('earn')
  async earn(@Body() body: EarnPointsRequest) {
    try {
      const result = await this.loyaltyService.earnPoints(body.customerId, body.points, body.expiresAt, body.origin);
      return createApiResponse(result);
    } catch (err: any) {
      return createApiError('EARN_POINTS_ERROR', err.message || 'Internal error', 500);
    }
  }
}
