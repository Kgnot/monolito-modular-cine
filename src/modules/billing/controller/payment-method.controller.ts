import { City } from '@database/region';
import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';
import {
  NON_CENTRAL_CITIES,
  NonCentralCityPipe,
} from '@shared/infrastructure/http/pipes';
import { BillingControllerBase } from './billing-controller.base';
import { PaymentMethodRequest, PaymentMethodResponse } from './dto';
import { PaymentMethodServiceImpl } from '../services/generic/impl';

@ApiTags('Billing - Payment Methods')
@Controller('billing/payment-methods')
export class PaymentMethodController extends BillingControllerBase {
  constructor(private readonly paymentMethodService: PaymentMethodServiceImpl) {
    super();
  }

  @Get()
  @ApiOperation({ summary: 'List payment methods' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: PaymentMethodResponse, isArray: true })
  async findAll(@Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.paymentMethodService.findAll(city));
    return createApiResponse(this.toResponses(PaymentMethodResponse, result).map(r => ({ ...r, city })));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get payment method by id' })
  @ApiParam({ name: 'id', type: Number })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: PaymentMethodResponse })
  async findById(@Param('id') id: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.paymentMethodService.findById(city, Number(id)));
    return createApiResponse({ ...this.toResponse(PaymentMethodResponse, result), city });
  }

  @Get('code/:code')
  @ApiOperation({ summary: 'Get payment method by code' })
  @ApiParam({ name: 'code' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: PaymentMethodResponse })
  async findByCode(@Param('code') code: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.paymentMethodService.findByCode(city, code));
    return createApiResponse({ ...this.toResponse(PaymentMethodResponse, result), city });
  }

  // shouldtn be here, only for external things, no for this medium
  // TODO do an internal api to use it.
  @Post()
  @ApiOperation({ summary: 'Create or save payment method' })
  @ApiCreatedResponse({ type: PaymentMethodResponse })
  async save(@Body() body: PaymentMethodRequest) {
    const result = this.unwrap(await this.paymentMethodService.save(body.city, body));
    return createApiResponse({ ...this.toResponse(PaymentMethodResponse, result), city: body.city });
  }

  // shouldtn be here, only for external things, no for this medium
  // TODO do an internal api to use it.
  @Delete(':id')
  @ApiOperation({ summary: 'Delete payment method by id' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ description: 'Payment method deleted' })
  async deleteById(@Query('city', NonCentralCityPipe) city: City, @Param('id') id: string) {
    this.unwrap(await this.paymentMethodService.deleteById(city, Number(id)));
    return createApiResponse(true);
  }
}