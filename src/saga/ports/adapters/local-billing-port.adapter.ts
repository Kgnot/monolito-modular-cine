import { Inject, Injectable } from '@nestjs/common';
import { BILLING_API, } from '@/modules/billing/api/billing.token';
import type { BillingPort as ModuleBillingPort, } from '@/modules/billing/api/billing.api';
import type { BillingPort, CreateSaleResponse, InvoiceItem, InvoiceResponse, PaymentPort, } from '../billing.port';
import type { City } from '@database/region';

@Injectable()
export class LocalBillingPortAdapter implements BillingPort {
  constructor(
    @Inject(BILLING_API)
    private readonly api: ModuleBillingPort,
  ) { }
  async createSale(city: City, customerId: string): Promise<CreateSaleResponse> {
    return await this.api.createSale(city, customerId).then(result => {
      if (!result.id) {
        throw new Error('Billing API returned an incomplete sale payload');
      }
      return {
        saleId: result.id,
      };
    });
  }


  async createInvoiceWithPayment(
    city: City,
    customerId: string,
    totalInvoice: number,
    items: InvoiceItem[],
    payment: PaymentPort,
  ): Promise<InvoiceResponse> {
    const invoice = await this.api.createInvoiceWithPayment(
      city,
      customerId,
      totalInvoice,
      items,
      payment,
    );

    if (!invoice.id || invoice.invoiceNumber == null || invoice.total == null) {
      throw new Error('Billing API returned an incomplete invoice payload');
    }

    return {
      id: invoice.id,
      invoiceNumber: invoice.invoiceNumber,
      total: Number(invoice.total),
    };
  }
}
