import { City } from '@database/region';
import { Result } from '@shared/utils/Result';
import type { EventBus } from '@shared/domain/EventBus';
import { Invoice, InvoiceItem, InvoiceItemSnack, InvoiceItemTicket, Payment, Sale } from '../../persistence/local/entity';
import { InvoiceDto } from '../generic/dto';
import { TypeOrmUnitWork } from '../../utils/unit-of-work';
import { InvoiceCreatedEvent } from '../../events/invoice-created.event';
import {
  CreateInvoiceDataCommand,
  CreateInvoiceItemCommand,
  CreateInvoicePaymentCommand,
  CreateInvoiceSaleCommand,
} from './dto';

export type CreateInvoiceGraphCommand = {
  city: City;
  sale: CreateInvoiceSaleCommand;
  invoice: CreateInvoiceDataCommand;
  items: CreateInvoiceItemCommand[];
};

export class BillingValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'BillingValidationError';
  }
}

function unwrapResult<T>(result: Result<T>): T {
  if (result.isError()) {
    throw result.getError();
  }

  return result.getValue();
}

function computeItemTotal(item: CreateInvoiceItemCommand): number {
  if (item.totalPrice != null) {
    return item.totalPrice;
  }

  const quantity = item.quantity ?? 0;
  const unitPrice = item.unitPrice ?? 0;
  return quantity * unitPrice;
}
// to compute total of invoice
function computeInvoiceTotal(items: CreateInvoiceItemCommand[]): number {
  return items.reduce((total, item) => total + computeItemTotal(item), 0);
}

// Abstract use case to multiple uses
export abstract class CreateInvoiceGraphUseCase {
  // implements unit of work
  constructor(
    private readonly unitOfWork: TypeOrmUnitWork,
    private readonly eventBus: EventBus,
  ) { }
  // optional payment command.
  protected async persistGraph(
    command: CreateInvoiceGraphCommand,
    payment?: CreateInvoicePaymentCommand,
  ): Promise<Result<InvoiceDto>> {
    try {
      if (command.items.length === 0) {
        return Result.error(new BillingValidationError('Invoice items are required'));
      }
      // use unit of work
      const invoiceDto = await this.unitOfWork.execute(command.city, async (factory) => {
        const saleRepository = factory.saleRepository();
        const invoiceRepository = factory.invoiceRepository();
        const invoiceItemRepository = factory.invoiceItemRepository();
        const invoiceItemTicketRepository = factory.invoiceItemTicketRepository();
        const invoiceItemSnackRepository = factory.invoiceItemSnackRepository();
        const paymentRepository = factory.paymentRepository();
        // save the sale
        const savedSale = unwrapResult(await saleRepository.save(Object.assign(new Sale(), {
          customerId: command.sale.customerId,
        })));
        // create the invoice total
        const invoiceTotal = command.invoice.total ?? computeInvoiceTotal(command.items);
        // save the invoice
        const savedInvoice = unwrapResult(await invoiceRepository.save(Object.assign(new Invoice(), {
          saleId: savedSale.id,
          issuedAt: new Date(),
          total: invoiceTotal,
        })));

        for (const item of command.items) {
          if (item.ticketId && item.snackOrderId) {
            throw new BillingValidationError('Invoice item cannot reference ticket and snack order at the same time');
          }
          // for each invoice item create this one
          const savedInvoiceItem = unwrapResult(await invoiceItemRepository.save(Object.assign(new InvoiceItem(), {
            invoiceId: savedInvoice.id,
            typeId: item.typeId,
            quantity: item.quantity ?? null,
            unitPrice: item.unitPrice ?? null,
            totalPrice: item.totalPrice ?? computeItemTotal(item),
          })));
          // create the relation with ticket or snack order if exist
          if (item.ticketId) {
            unwrapResult(await invoiceItemTicketRepository.save(Object.assign(new InvoiceItemTicket(), {
              invoiceItemId: savedInvoiceItem.id,
              ticketId: item.ticketId,
            })));
          }
          // if snack order exist, create the relation with snack order and save snack name if exist
          if (item.snackOrderId) {
            unwrapResult(await invoiceItemSnackRepository.save(Object.assign(new InvoiceItemSnack(), {
              invoiceItemId: savedInvoiceItem.id,
              snackOrderId: item.snackOrderId,
              snackName: item.snackName ?? null,
            })));
          }
        }
        // do paument 
        if (payment) {
          unwrapResult(await paymentRepository.save(Object.assign(new Payment(), {
            saleId: savedSale.id,
            methodId: payment.methodId,
            statusId: payment.statusId,
            amount: payment.amount ?? invoiceTotal,
            paidAt: new Date(),
          })));
        }

        return Object.assign(new InvoiceDto(), savedInvoice);
      });

      await this.eventBus.publish([
        new InvoiceCreatedEvent({
          customer_id: command.sale.customerId,
          tickets: command.items
            .filter((item) => !!item.ticketId)
            .map((item) => ({ ticketId: item.ticketId as string })),
          snacks: command.items
            .filter((item) => !!item.snackOrderId)
            .map((item) => ({
              snackOrderId: item.snackOrderId as string,
              snackName: item.snackName ?? null,
            })),
        }),
      ]);

      return Result.ok(invoiceDto);
    } catch (error) {
      return Result.error(error instanceof Error ? error : new Error(String(error)));
    }
  }
}