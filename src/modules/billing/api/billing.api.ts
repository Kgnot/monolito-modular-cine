import { City } from "@database/region";
import { CreateInvoiceItemCommand, CreateInvoicePaymentCommand } from "../services/usecase";
import { InvoiceDto, SaleDto } from "../services";



export interface BillingPort {
  createInvoiceWithPayment(
    city: City,
    customerId: string,
    totalInvoice: number,
    items: CreateInvoiceItemCommand[],
    payment: CreateInvoicePaymentCommand,
  ): Promise<InvoiceDto>;

  createSale(city: City, customerId: string): Promise<SaleDto>;
}
