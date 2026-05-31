import { City } from '@database/region';
import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';
import { BillingControllerBase } from './billing-controller.base';
import { InvoiceItemTicketRequest, InvoiceItemTicketResponse } from './dto';
import { InvoiceItemTicketServiceImpl } from '../services/generic/impl';

@ApiTags('Billing - Invoice Item Tickets')
@Controller('billing/invoice-item-tickets')
export class InvoiceItemTicketController extends BillingControllerBase {
  constructor(private readonly invoiceItemTicketService: InvoiceItemTicketServiceImpl) {
    super();
  }

  @Get()
  @ApiOperation({ summary: 'List invoice item tickets' })
  @ApiQuery({ name: 'city', enum: City, description: 'City context' })
  @ApiOkResponse({ type: InvoiceItemTicketResponse, isArray: true })
  async findAll(@Query('city') city: City) {
    const result = this.unwrap(await this.invoiceItemTicketService.findAll(city));
    return createApiResponse(this.toResponses(InvoiceItemTicketResponse, result).map(r => ({...r, city})));
  }

  @Get('invoice-item/:invoiceItemId')
  @ApiOperation({ summary: 'Get ticket specialization by invoice item' })
  @ApiParam({ name: 'invoiceItemId', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: City, description: 'City context' })
  @ApiOkResponse({ type: InvoiceItemTicketResponse })
  async findByInvoiceItemId(@Param('invoiceItemId') invoiceItemId: string, @Query('city') city: City) {
    const result = this.unwrap(await this.invoiceItemTicketService.findByInvoiceItemId(city, invoiceItemId));
    return createApiResponse({...this.toResponse(InvoiceItemTicketResponse, result), city});
  }

  @Get('ticket/:ticketId')
  @ApiOperation({ summary: 'List invoice item tickets by ticket' })
  @ApiParam({ name: 'ticketId', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: City, description: 'City context' })
  @ApiOkResponse({ type: InvoiceItemTicketResponse, isArray: true })
  async findByTicketId(@Param('ticketId') ticketId: string, @Query('city') city: City) {
    const result = this.unwrap(await this.invoiceItemTicketService.findByTicketId(city, ticketId));
    return createApiResponse(this.toResponses(InvoiceItemTicketResponse, result).map(r => ({...r, city})));
  }
  //
  // @Post()
  // @ApiOperation({ summary: 'Create or save invoice item ticket' })
  // @ApiCreatedResponse({ type: InvoiceItemTicketResponse })
  // async save(@Body() body: InvoiceItemTicketRequest) {
  //   const result = this.unwrap(await this.invoiceItemTicketService.save(body.city, body));
  //   return createApiResponse({...this.toResponse(InvoiceItemTicketResponse, result), city: body.city});
  // }

  @Delete('invoice-item/:invoiceItemId')
  @ApiOperation({ summary: 'Delete invoice item ticket by invoice item id' })
  @ApiParam({ name: 'invoiceItemId', format: 'uuid' })
  @ApiQuery({ name: 'city', enum: City, description: 'City context' })
  @ApiOkResponse({ description: 'Invoice item ticket deleted' })
  async deleteByInvoiceItemId(@Param('invoiceItemId') invoiceItemId: string, @Query('city') city: City) {
    this.unwrap(await this.invoiceItemTicketService.deleteByInvoiceItemId(city, invoiceItemId));
    return createApiResponse(true);
  }
}