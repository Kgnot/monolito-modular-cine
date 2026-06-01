import { City } from '@database/region';
import { Controller, Delete, Get, Param, Query } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';
import {
  NON_CENTRAL_CITIES,
  NonCentralCityPipe,
} from '@shared/infrastructure/http/pipes';
import { BillingControllerBase } from './billing-controller.base';
import { InvoiceItemSnackResponse } from './dto';
import { InvoiceItemSnackServiceImpl } from '../services/generic/impl';

@ApiTags('Billing - Invoice Item Snacks')
@Controller('billing/invoice-item-snacks')
export class InvoiceItemSnackController extends BillingControllerBase {
  constructor(private readonly invoiceItemSnackService: InvoiceItemSnackServiceImpl) {
    super();
  }

  @Get()
  @ApiOperation({ summary: 'List invoice item snacks' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: InvoiceItemSnackResponse, isArray: true })
  async findAll(@Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.invoiceItemSnackService.findAll(city));
    return createApiResponse(this.toResponses(InvoiceItemSnackResponse, result).map(r => ({...r, city})));
  }

  @Get('invoice-item/:invoiceItemId')
  @ApiOperation({ summary: 'Get snack specialization by invoice item' })
  @ApiParam({ name: 'invoiceItemId', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: InvoiceItemSnackResponse })
  async findByInvoiceItemId(@Param('invoiceItemId') invoiceItemId: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.invoiceItemSnackService.findByInvoiceItemId(city, invoiceItemId));
    return createApiResponse({...this.toResponse(InvoiceItemSnackResponse, result), city});
  }

  @Get('snack-order/:snackOrderId')
  @ApiOperation({ summary: 'List invoice item snacks by snack order' })
  @ApiParam({ name: 'snackOrderId', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: InvoiceItemSnackResponse, isArray: true })
  async findBySnackOrderId(@Param('snackOrderId') snackOrderId: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.invoiceItemSnackService.findBySnackOrderId(city, snackOrderId));
    return createApiResponse(this.toResponses(InvoiceItemSnackResponse, result).map(r => ({...r, city})));
  }
  //
  // @Post()
  // @ApiOperation({ summary: 'Create or save invoice item snack' })
  // @ApiCreatedResponse({ type: InvoiceItemSnackResponse })
  // async save(@Body() body: InvoiceItemSnackRequest) {
  //   const result = this.unwrap(await this.invoiceItemSnackService.save(body.city, body));
  //   return createApiResponse({...this.toResponse(InvoiceItemSnackResponse, result), city: body.city});
  // }

  @Delete('invoice-item/:invoiceItemId')
  @ApiOperation({ summary: 'Delete invoice item snack by invoice item id' })
  @ApiParam({ name: 'invoiceItemId', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ description: 'Invoice item snack deleted' })
  async deleteByInvoiceItemId(@Param('invoiceItemId') invoiceItemId: string, @Query('city', NonCentralCityPipe) city: City) {
    this.unwrap(await this.invoiceItemSnackService.deleteByInvoiceItemId(city, invoiceItemId));
    return createApiResponse(true);
  }
}