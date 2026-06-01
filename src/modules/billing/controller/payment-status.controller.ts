import { City } from '@database/region';
import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';
import {
  NON_CENTRAL_CITIES,
  NonCentralCityPipe,
} from '@shared/infrastructure/http/pipes';
import { BillingControllerBase } from './billing-controller.base';
import { PaymentStatusRequest, PaymentStatusResponse } from './dto';
import { PaymentStatusServiceImpl } from '../services/generic/impl';

@ApiTags('Billing - Payment Statuses')
@Controller('billing/payment-statuses')
export class PaymentStatusController extends BillingControllerBase {
  constructor(private readonly paymentStatusService: PaymentStatusServiceImpl) {
    super();
  }

  @Get()
  @ApiOperation({ summary: 'List payment statuses' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: PaymentStatusResponse, isArray: true })
  async findAll(@Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.paymentStatusService.findAll(city));
    return createApiResponse(this.toResponses(PaymentStatusResponse, result).map(r => ({ ...r, city })));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get payment status by id' })
  @ApiParam({ name: 'id', type: Number })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: PaymentStatusResponse })
  async findById(@Param('id') id: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.paymentStatusService.findById(city, Number(id)));
    return createApiResponse({ ...this.toResponse(PaymentStatusResponse, result), city });
  }

  @Get('code/:code')
  @ApiOperation({ summary: 'Get payment status by code' })
  @ApiParam({ name: 'code' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: PaymentStatusResponse })
  async findByCode(@Param('code') code: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.paymentStatusService.findByCode(city, code));
    return createApiResponse({ ...this.toResponse(PaymentStatusResponse, result), city });
  }

  // shouldtn be here, only for external things, no for this medium
  // TODO do an internal api to use it.
  @Post()
  @ApiOperation({ summary: 'Create or save payment status' })
  @ApiCreatedResponse({ type: PaymentStatusResponse })
  async save(@Body() body: PaymentStatusRequest) {
    const result = this.unwrap(await this.paymentStatusService.save(body.city, body));
    return createApiResponse({ ...this.toResponse(PaymentStatusResponse, result), city: body.city });
  }

  // shouldtn be here, only for external things, no for this medium
  // TODO do an internal api to use it.
  @Delete(':id')
  @ApiOperation({ summary: 'Delete payment status by id' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ description: 'Payment status deleted' })
  async deleteById(@Query('city', NonCentralCityPipe) city: City, @Param('id') id: string) {
    this.unwrap(await this.paymentStatusService.deleteById(city, Number(id)));
    return createApiResponse(true);
  }
}