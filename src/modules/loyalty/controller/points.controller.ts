import { Body, Controller, Post } from '@nestjs/common';
import { createApiResponse, createApiError } from '../../../shared/infrastructure/http/api.helper';
import { EarnPointsRequest } from '../api/dto/earnPoints.request';
import { EarnPointsUseCase } from '../service/usecases/earnPoints.usecase';

@Controller('points')
export class PointsController {
  constructor(private readonly earnPoints: EarnPointsUseCase) {}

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
