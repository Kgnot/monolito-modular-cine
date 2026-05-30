import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { createApiResponse, createApiError } from '@shared/infrastructure/http/api.helper';
import { CreateRewardRequest } from '../api/dto/createReward.request';
import { LoyaltyService } from '@modules/loyalty/service';

@Controller('rewards')
export class RewardController {
  constructor(private readonly loyaltyService: LoyaltyService) {}

  @Get(':code')
  async getByCode(@Param('code') code: string) {
    try {
      const reward = await this.loyaltyService.getRewardByCode(code);
      if (!reward) return createApiError('REWARD_NOT_FOUND', `Reward ${code} not found`, 404);
      return createApiResponse(reward);
    } catch (err: any) {
      return createApiError('GET_REWARD_ERROR', err.message || 'Internal error', 500);
    }
  }

  @Post()
  async create(@Body() body: CreateRewardRequest) {
    try {
      const reward = await this.loyaltyService.createReward(body);
      return createApiResponse(reward);
    } catch (err: any) {
      return createApiError('CREATE_REWARD_ERROR', err.message || 'Internal error', 500);
    }
  }
}
