import { Body, Controller, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';
import { BillingControllerBase } from '../billing-controller.base';
import { CreateInvoiceWithPaymentRequest, CreateInvoiceResponse } from './dto';
import { CreateInvoiceWithPaymentUseCase } from '../../services/usecase';

@ApiTags('Billing - Invoices')
@Controller('billing/invoices/with-payment')
export class CreateInvoiceWithPaymentController extends BillingControllerBase {
  constructor(private readonly createInvoiceWithPaymentUseCase: CreateInvoiceWithPaymentUseCase) {
    super();
  }

  @Post()
  @ApiOperation({ summary: 'Create invoice with sale, items and payment' })
  @ApiCreatedResponse({ type: CreateInvoiceResponse })
  async create(@Body() body: CreateInvoiceWithPaymentRequest) {
    const result = this.unwrap(await this.createInvoiceWithPaymentUseCase.execute(body));
    return createApiResponse({ ...this.toResponse(CreateInvoiceResponse, result), city: body.city });
  }
}