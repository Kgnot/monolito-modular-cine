import { City } from "@database/region";
import { InvoiceDto } from "../services";
import { CreateInvoiceItemCommand, CreateInvoicePaymentCommand, CreateInvoiceSaleCommand, CreateInvoiceWithPaymentCommand, CreateInvoiceWithPaymentUseCase } from "../services/usecase";
import { BillingPort } from "./billing.api";
import { Inject } from "@nestjs/common";
// implementation
export class BillingImplApi implements BillingPort {

    constructor(
        @Inject() private readonly createInvoiceWithPaymentUseCase: CreateInvoiceWithPaymentUseCase,
    ) { }

    async createInvoiceWithPayment(city: City,
        customerId: string,
        totalInvoice: number,
        items: CreateInvoiceItemCommand[],
        payment: CreateInvoicePaymentCommand): Promise<InvoiceDto> {
        const cmd = {
            city,
            sale: {
                customerId,
            } as CreateInvoiceSaleCommand,
            invoice: {
                total: totalInvoice,
            },
            items,
            payment,
        } as CreateInvoiceWithPaymentCommand;

        const result = await this.createInvoiceWithPaymentUseCase.execute(cmd);
        if (result.isError()) {
            throw new Error(result.getError().message);
        }
        return result.getValue();
    }
}