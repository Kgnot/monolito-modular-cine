import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';
import { City } from '@database/region';
import {
  NON_CENTRAL_CITIES,
  NonCentralCityPipe,
} from '@shared/infrastructure/http/pipes';
import { BillingControllerBase } from './billing-controller.base';
import { SaleRequest } from './dto';
import { SaleResponse } from './dto';
import { SaleServiceImpl } from '../services/generic/impl';

@ApiTags('Billing - Sales')
@Controller('billing/sales')
export class SaleController extends BillingControllerBase {
  constructor(private readonly saleService: SaleServiceImpl) {
    super();
  }

  @Get()
  @ApiOperation({ summary: 'List sales' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: SaleResponse, isArray: true })
  async findAll(@Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.saleService.findAll(city));
    return createApiResponse(this.toResponses(SaleResponse, result).map(r => ({ ...r, city })));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get sale by id' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: SaleResponse })
  async findById(@Param('id') id: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.saleService.findById(city, id));
    return createApiResponse({ ...this.toResponse(SaleResponse, result), city });
  }

  @Get('customer/:customerId')
  @ApiOperation({ summary: 'List sales by customer' })
  @ApiParam({ name: 'customerId', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: SaleResponse, isArray: true })
  async findByCustomerId(@Param('customerId') customerId: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.saleService.findByCustomerId(city, customerId));
    return createApiResponse(this.toResponses(SaleResponse, result).map(r => ({ ...r, city })));
  }

  @Post()
  @ApiOperation({ summary: 'Create or save sale' })
  @ApiCreatedResponse({ type: SaleResponse })
  async save(@Body() body: SaleRequest) {
    const result = this.unwrap(await this.saleService.save(body.city, body));
    return createApiResponse({ ...this.toResponse(SaleResponse, result), city: body.city });
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete sale by id' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ description: 'Sale deleted' })
  async deleteById(@Param('id') id: string, @Query('city', NonCentralCityPipe) city: City) {
    this.unwrap(await this.saleService.deleteById(city, id));
    return createApiResponse(true);
  }
}