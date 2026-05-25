import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { createApiResponse, createApiError } from '../../../shared/infrastructure/http/api.helper';
import { CreateRewardRequest } from '../api/dto/createReward.request';
import { REWARD_REPOSITORY } from '../persistence/repository/interface';
import { Inject } from '@nestjs/common';
import { LoyaltyMapper } from '../service/loyalty.mapper';

@Controller('rewards')
export class RewardController {
  constructor(@Inject(REWARD_REPOSITORY) private readonly rewardRepo: any) {}

  /**
   * Get reward details by code
   * @param code - Unique reward code (e.g., "MOVIE_TICKET")
   * @returns Reward object with points cost and active status
   * @example GET /rewards/MOVIE_TICKET
   */
  @Get(':code')
  async getByCode(@Param('code') code: string) {
    try {
      const reward = await this.rewardRepo.findByCode(code);
      if (!reward) return createApiError('REWARD_NOT_FOUND', `Reward ${code} not found`, 404);
      const dto = LoyaltyMapper.toRewardDto(reward);
      return createApiResponse(dto);
    } catch (err: any) {
      return createApiError('GET_REWARD_ERROR', err.message || 'Internal error', 500);
    }
  }

  /**
   * Create a new reward in the catalog
   * @param body - CreateRewardRequest with code, name, pointsCost, and optional isActive
   * @returns Created reward object
   * @example POST /rewards
   * {
   *   "code": "MOVIE_TICKET",
   *   "name": "Free Movie Ticket",
   *   "pointsCost": 100,
   *   "isActive": true
   * }
   */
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
      const dto = LoyaltyMapper.toRewardDto(saved);
      return createApiResponse(dto);
    } catch (err: any) {
      return createApiError('CREATE_REWARD_ERROR', err.message || 'Internal error', 500);
    }
  }
}
