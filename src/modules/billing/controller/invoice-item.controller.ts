import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';
import { City } from '@database/region';
import { BillingControllerBase } from './billing-controller.base';
import { InvoiceItemRequest, InvoiceItemResponse } from './dto';
import { InvoiceItemServiceImpl } from '../services/generic/impl';

@ApiTags('Billing - Invoice Items')
@Controller('billing/invoice-items')
export class InvoiceItemController extends BillingControllerBase {
  constructor(private readonly invoiceItemService: InvoiceItemServiceImpl) {
    super();
  }

  @Get()
  @ApiOperation({ summary: 'List invoice items' })
  @ApiQuery({ name: 'city', enum: City, description: 'City context' })
  @ApiOkResponse({ type: InvoiceItemResponse, isArray: true })
  async findAll(@Query('city') city: City) {
    const result = this.unwrap(await this.invoiceItemService.findAll(city));
    return createApiResponse(this.toResponses(InvoiceItemResponse, result).map(r => ({...r, city})));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get invoice item by id' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: City, description: 'City context' })
  @ApiOkResponse({ type: InvoiceItemResponse })
  async findById(@Param('id') id: string, @Query('city') city: City) {
    const result = this.unwrap(await this.invoiceItemService.findById(city, id));
    return createApiResponse({...this.toResponse(InvoiceItemResponse, result), city});
  }

  @Get('invoice/:invoiceId')
  @ApiOperation({ summary: 'List invoice items by invoice' })
  @ApiParam({ name: 'invoiceId', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: City, description: 'City context' })
  @ApiOkResponse({ type: InvoiceItemResponse, isArray: true })
  async findByInvoiceId(@Param('invoiceId') invoiceId: string, @Query('city') city: City) {
    const result = this.unwrap(await this.invoiceItemService.findByInvoiceId(city, invoiceId));
    return createApiResponse(this.toResponses(InvoiceItemResponse, result).map(r => ({...r, city})));
  }

  @Get('type/:typeId')
  @ApiOperation({ summary: 'List invoice items by type' })
  @ApiParam({ name: 'typeId', type: Number })
  @ApiQuery({ name: 'city', enum: City, description: 'City context' })
  @ApiOkResponse({ type: InvoiceItemResponse, isArray: true })
  async findByTypeId(@Param('typeId') typeId: string, @Query('city') city: City) {
    const result = this.unwrap(await this.invoiceItemService.findByTypeId(city, Number(typeId)));
    return createApiResponse(this.toResponses(InvoiceItemResponse, result).map(r => ({...r, city})));
  }
  //
  // @Post()
  // @ApiOperation({ summary: 'Create or save invoice item' })
  // @ApiCreatedResponse({ type: InvoiceItemResponse })
  // async save(@Body() body: InvoiceItemRequest) {
  //   const result = this.unwrap(await this.invoiceItemService.save(body.city, body));
  //   return createApiResponse({...this.toResponse(InvoiceItemResponse, result), city: body.city});
  // }
  //
  @Delete(':id')
  @ApiOperation({ summary: 'Delete invoice item by id' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: City, description: 'City context' })
  @ApiOkResponse({ description: 'Invoice item deleted' })
  async deleteById(@Param('id') id: string, @Query('city') city: City) {
    this.unwrap(await this.invoiceItemService.deleteById(city, id));
    return createApiResponse(true);
  }
}