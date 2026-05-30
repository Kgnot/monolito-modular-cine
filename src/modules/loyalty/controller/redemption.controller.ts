import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { RedemptionService } from '../service/redemption.service';
import { RedeemRewardRequest } from './dto/redemption.request';
import { RedemptionResponse } from './dto/redemption.response';
import { RedemptionControllerMapper } from './mapper/redemption.mapper';
import { RedeemRewardUseCase } from '@modules/loyalty/service/usecase/redeemReward.usecase';

@ApiTags('Loyalty - Redemptions')
@Controller('loyalty/redemptions')
export class RedemptionController {
  constructor(
    private readonly redemptionService: RedemptionService,
    private readonly redeemRewardUseCase: RedeemRewardUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Redeem a reward using loyalty points' })
  @ApiCreatedResponse({ type: RedemptionResponse })
  async redeem(@Body() body: RedeemRewardRequest): Promise<RedemptionResponse> {
    const dto = await this.redeemRewardUseCase.execute(body);
    return RedemptionControllerMapper.toResponse(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all redemptions' })
  @ApiOkResponse({ type: RedemptionResponse, isArray: true })
  async findAll(): Promise<RedemptionResponse[]> {
    const dtos = await this.redemptionService.findAll();
    return dtos.map(RedemptionControllerMapper.toResponse);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get redemption by ID' })
  @ApiOkResponse({ type: RedemptionResponse })
  async findById(@Param('id') id: string): Promise<RedemptionResponse> {
    const dto = await this.redemptionService.findById(id);
    return RedemptionControllerMapper.toResponse(dto);
  }

  @Get('customer/:customerId')
  @ApiOperation({ summary: 'Get all redemptions for a customer' })
  @ApiOkResponse({ type: RedemptionResponse, isArray: true })
  async findByCustomer(@Param('customerId') customerId: string): Promise<RedemptionResponse[]> {
    const dtos = await this.redemptionService.findByCustomerId(customerId);
    return dtos.map(RedemptionControllerMapper.toResponse);
  }
}