import { City } from '@database/region';
import { Controller, Delete, Get, Param, Query } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';
import {
  NON_CENTRAL_CITIES,
  NonCentralCityPipe,
} from '@shared/infrastructure/http/pipes';
import { BillingControllerBase } from './billing-controller.base';
import { PaymentResponse } from './dto';
import { PaymentServiceImpl } from '../services/generic/impl';

@ApiTags('Billing - Payments')
@Controller('billing/payments')
export class PaymentController extends BillingControllerBase {
  constructor(private readonly paymentService: PaymentServiceImpl) {
    super();
  }

  @Get()
  @ApiOperation({ summary: 'List payments' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: PaymentResponse, isArray: true })
  async findAll(@Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.paymentService.findAll(city));
    return createApiResponse(this.toResponses(PaymentResponse, result).map(r => ({...r, city})));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get payment by id' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: PaymentResponse })
  async findById(@Param('id') id: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.paymentService.findById(city, id));
    return createApiResponse({...this.toResponse(PaymentResponse, result), city});
  }

  @Get('sale/:saleId')
  @ApiOperation({ summary: 'List payments by sale' })
  @ApiParam({ name: 'saleId', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: PaymentResponse, isArray: true })
  async findBySaleId(@Param('saleId') saleId: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.paymentService.findBySaleId(city, saleId));
    return createApiResponse(this.toResponses(PaymentResponse, result).map(r => ({...r, city})));
  }

  @Get('method/:methodId')
  @ApiOperation({ summary: 'List payments by method' })
  @ApiParam({ name: 'methodId', type: Number })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: PaymentResponse, isArray: true })
  async findByMethodId(@Param('methodId') methodId: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.paymentService.findByMethodId(city, Number(methodId)));
    return createApiResponse(this.toResponses(PaymentResponse, result).map(r => ({...r, city})));
  }

  @Get('status/:statusId')
  @ApiOperation({ summary: 'List payments by status' })
  @ApiParam({ name: 'statusId', type: Number })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: PaymentResponse, isArray: true })
  async findByStatusId(@Param('statusId') statusId: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.paymentService.findByStatusId(city, Number(statusId)));
    return createApiResponse(this.toResponses(PaymentResponse, result).map(r => ({...r, city})));
  }

  // @Post()
  // @ApiOperation({ summary: 'Create or save payment' })
  // @ApiCreatedResponse({ type: PaymentResponse })
  // async save(@Body() body: PaymentRequest) {
  //   const result = this.unwrap(await this.paymentService.save(body.city, body));
  //   return createApiResponse({...this.toResponse(PaymentResponse, result), city: body.city});
  // }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete payment by id' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ description: 'Payment deleted' })
  async deleteById(@Query('city', NonCentralCityPipe) city: City, @Param('id') id: string) {
    this.unwrap(await this.paymentService.deleteById(city, id));
    return createApiResponse(true);
  }
}