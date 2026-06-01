import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';
import { City } from '@database/region';
import {
  NON_CENTRAL_CITIES,
  NonCentralCityPipe,
} from '@shared/infrastructure/http/pipes';
import { BillingControllerBase } from './billing-controller.base';
import { InvoiceRequest, InvoiceResponse } from './dto';
import { InvoiceServiceImpl } from '../services/generic/impl';

@ApiTags('Billing - Invoices')
@Controller('billing/invoices')
export class InvoiceController extends BillingControllerBase {
  constructor(private readonly invoiceService: InvoiceServiceImpl) {
    super();
  }

  @Get()
  @ApiOperation({ summary: 'List invoices' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: InvoiceResponse, isArray: true })
  async findAll(@Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.invoiceService.findAll(city));
    return createApiResponse(this.toResponses(InvoiceResponse, result).map(r => ({ ...r, city })));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get invoice by id' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: InvoiceResponse })
  async findById(@Param('id') id: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.invoiceService.findById(city, id));
    return createApiResponse({ ...this.toResponse(InvoiceResponse, result), city });
  }

  @Get('sale/:saleId')
  @ApiOperation({ summary: 'List invoices by sale' })
  @ApiParam({ name: 'saleId', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: InvoiceResponse, isArray: true })
  async findBySaleId(@Param('saleId') saleId: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.invoiceService.findBySaleId(city, saleId));
    return createApiResponse(this.toResponses(InvoiceResponse, result).map(r => ({ ...r, city })));
  }

  @Get('number/:invoiceNumber')
  @ApiOperation({ summary: 'Get invoice by invoice number' })
  @ApiParam({ name: 'invoiceNumber', type: Number })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ type: InvoiceResponse })
  async findByInvoiceNumber(@Param('invoiceNumber') invoiceNumber: string, @Query('city', NonCentralCityPipe) city: City) {
    const result = this.unwrap(await this.invoiceService.findByInvoiceNumber(city, Number(invoiceNumber)));
    return createApiResponse({ ...this.toResponse(InvoiceResponse, result), city });
  }

  @Post()
  @ApiOperation({ summary: 'Create or save invoice' })
  @ApiCreatedResponse({ type: InvoiceResponse })
  async save(@Body() body: InvoiceRequest) {
    const result = this.unwrap(await this.invoiceService.save(body.city, body));
    return createApiResponse({ ...this.toResponse(InvoiceResponse, result), city: body.city });
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete invoice by id' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: NON_CENTRAL_CITIES, description: 'City context' })
  @ApiOkResponse({ description: 'Invoice deleted' })
  async deleteById(@Param('id') id: string, @Query('city', NonCentralCityPipe) city: City) {
    this.unwrap(await this.invoiceService.deleteById(city, id));
    return createApiResponse(true);
  }
}