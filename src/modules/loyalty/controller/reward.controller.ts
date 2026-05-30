import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiNoContentResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { RewardService } from '../service/reward.service';
import { CreateRewardRequest, UpdateRewardRequest } from './dto/reward.request';
import { RewardResponse } from './dto/reward.response';
import { RewardControllerMapper } from './mapper/reward.mapper';

@ApiTags('Loyalty - Rewards')
@Controller('loyalty/rewards')
export class RewardController {
  constructor(private readonly rewardService: RewardService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new reward' })
  @ApiCreatedResponse({ type: RewardResponse })
  async create(@Body() body: CreateRewardRequest): Promise<RewardResponse> {
    const dto = await this.rewardService.create(body);
    return RewardControllerMapper.toResponse(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all rewards' })
  @ApiOkResponse({ type: RewardResponse, isArray: true })
  async findAll(): Promise<RewardResponse[]> {
    const dtos = await this.rewardService.findAll();
    return dtos.map(RewardControllerMapper.toResponse);
  }

  @Get('active')
  @ApiOperation({ summary: 'List all active rewards' })
  @ApiOkResponse({ type: RewardResponse, isArray: true })
  async findAllActive(): Promise<RewardResponse[]> {
    const dtos = await this.rewardService.findAllActive();
    return dtos.map(RewardControllerMapper.toResponse);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get reward by ID' })
  @ApiOkResponse({ type: RewardResponse })
  async findById(@Param('id', ParseIntPipe) id: number): Promise<RewardResponse> {
    const dto = await this.rewardService.findById(id);
    return RewardControllerMapper.toResponse(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a reward' })
  @ApiOkResponse({ type: RewardResponse })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateRewardRequest,
  ): Promise<RewardResponse> {
    const dto = await this.rewardService.update(id, body);
    return RewardControllerMapper.toResponse(dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a reward' })
  @ApiNoContentResponse()
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.rewardService.delete(id);
  }
}
