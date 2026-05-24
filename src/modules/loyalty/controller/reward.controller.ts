import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { createApiResponse, createApiError } from '../../../shared/infrastructure/http/api.helper';
import { CreateRewardRequest } from '../api/dto/createReward.request';
import { REWARD_REPOSITORY } from '../persistence/repository/interface';
import { Inject } from '@nestjs/common';

@Controller('rewards')
export class RewardController {
  constructor(@Inject(REWARD_REPOSITORY) private readonly rewardRepo: any) {}

  @Get(':code')
  async getByCode(@Param('code') code: string) {
    try {
      const reward = await this.rewardRepo.findByCode(code);
      if (!reward) return createApiError('REWARD_NOT_FOUND', `Reward ${code} not found`, 404);
      return createApiResponse(reward);
    } catch (err: any) {
      return createApiError('GET_REWARD_ERROR', err.message || 'Internal error', 500);
    }
  }

  @Post()
  async create(@Body() body: CreateRewardRequest) {
    try {
      const reward = {
        code: body.code,
        name: body.name,
        pointsCost: body.pointsCost,
        isActive: body.isActive ?? true,
      };
      const saved = await this.rewardRepo.save(reward);
      return createApiResponse(saved);
    } catch (err: any) {
      return createApiError('CREATE_REWARD_ERROR', err.message || 'Internal error', 500);
    }
  }
}
