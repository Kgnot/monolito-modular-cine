import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { RedeemablePointService } from '../service/redeemablePoint.service';
import { AddPointsRequest } from './dto/redeemablePoint.request';
import { RedeemablePointResponse } from './dto/redeemablePoint.response';
import { RedeemablePointControllerMapper } from './mapper/redeemablePoint.mapper';

@ApiTags('Loyalty - Points')
@Controller('loyalty/points')
export class RedeemablePointController {
  constructor(private readonly pointService: RedeemablePointService) {}

  @Post()
  @ApiOperation({ summary: 'Add loyalty points to a customer' })
  @ApiCreatedResponse({ type: RedeemablePointResponse })
  async addPoints(@Body() body: AddPointsRequest): Promise<RedeemablePointResponse> {
    const dto = await this.pointService.addPoints({
      customerId: body.customerId,
      pointsEarned: body.pointsEarned,
      expiresAt: body.expiresAt,
    });
    return RedeemablePointControllerMapper.toResponse(dto);
  }

  @Get('customer/:customerId')
  @ApiOperation({ summary: 'Get all points for a customer' })
  @ApiOkResponse({ type: RedeemablePointResponse, isArray: true })
  async findByCustomer(@Param('customerId') customerId: string): Promise<RedeemablePointResponse[]> {
    const dtos = await this.pointService.findByCustomerId(customerId);
    return dtos.map(RedeemablePointControllerMapper.toResponse);
  }

  @Get('customer/:customerId/available')
  @ApiOperation({ summary: 'Get available (non-expired) points for a customer' })
  @ApiOkResponse({ type: RedeemablePointResponse, isArray: true })
  async findAvailable(@Param('customerId') customerId: string): Promise<RedeemablePointResponse[]> {
    const dtos = await this.pointService.findAvailableByCustomerId(customerId);
    return dtos.map(RedeemablePointControllerMapper.toResponse);
  }
}
