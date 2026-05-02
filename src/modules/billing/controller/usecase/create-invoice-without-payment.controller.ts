import { Body, Controller, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';
import { BillingControllerBase } from '../billing-controller.base';
import { CreateInvoiceResponse, CreateInvoiceWithoutPaymentRequest } from './dto';
import { CreateInvoiceWithoutPaymentUseCase } from '../../services/usecase';

@ApiTags('Billing - Invoices')
@Controller('billing/invoices/without-payment')
export class CreateInvoiceWithoutPaymentController extends BillingControllerBase {
  constructor(private readonly createInvoiceWithoutPaymentUseCase: CreateInvoiceWithoutPaymentUseCase) {
    super();
  }

  @Post()
  @ApiOperation({ summary: 'Create invoice with sale and items without payment' })
  @ApiCreatedResponse({ type: CreateInvoiceResponse })
  async create(@Body() body: CreateInvoiceWithoutPaymentRequest) {
    const result = this.unwrap(await this.createInvoiceWithoutPaymentUseCase.execute(body));
    return createApiResponse({ ...this.toResponse(CreateInvoiceResponse, result), city: body.city });
  }
}