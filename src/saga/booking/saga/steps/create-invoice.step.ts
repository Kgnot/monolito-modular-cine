import { Inject, Injectable, Logger } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import * as ports from '@/saga/ports';
import { SagaStep } from '@/saga/booking/saga/base/saga.step';
import { BookingContext } from '@/saga/booking/saga/context/booking.context';
import { computeTotalFromContext } from '@/saga/booking/utils/booking.utils';

@Injectable()
export class CreateInvoiceStep extends SagaStep {
  private readonly logger = new Logger(CreateInvoiceStep.name);

  constructor(
    @Inject(ports.SAGA_BILLING_PORT)
    private readonly billing: ports.BillingPort,
  ) {
    super();
  }

  async execute(ctx: BookingContext): Promise<Result<BookingContext>> {
    const items = this._buildInvoiceItems(ctx);

    const invoicePayment = {
      methodId: ctx.payment!.paymentMethod.id,
      statusId: 1,
      amount: ctx.payment!.amount,
    };

    // rehidratamos la entidad solo para usar computeTotalBooking()
    const total = computeTotalFromContext(ctx);

    try {
      const invoice = await this.billing.createInvoiceWithPayment(
        ctx.city,
        ctx.customerId,
        total,
        items,
        invoicePayment,
      );

      return Result.ok({
        ...ctx,
        invoice: {
          invoiceId: invoice.id,
          invoiceNumber: invoice.invoiceNumber.toString(),
        },
      });
    } catch (e) {
      this.logger.error('[CreateInvoiceStep] Error creando invoice', e);
      return Result.error(e);
    }
  }

  /**
   * Compensación: anular el invoice si el paso de ticket falla después.
   */
  async compensate(ctx: BookingContext): Promise<void> {
    if (!ctx.invoice?.invoiceId) return;

    this.logger.warn(
      `[CreateInvoiceStep] Compensando — anulando invoice ${ctx.invoice.invoiceId}`,
    );
    // await this.billing.cancelInvoice(ctx.city, ctx.invoice.invoiceId); // TODO. tambien hacer
  }

  // construye los line items mezclando asientos y snacks
  private _buildInvoiceItems(ctx: BookingContext): ports.InvoiceItem[] {
    return [
      // un item por asiento — typeId 2 = TICKET
      ...(ctx.seats?.map((seat) => ({
        typeId: 2,
        quantity: 1,
        unitPrice: seat.price,
        totalPrice: seat.price,
        ticketId: (seat as any).ticketId,
      })) ?? []),
      // un item por snack — typeId 1 = SNACK
      ...(ctx.snacks?.map((snack) => ({
        typeId: 1,
        quantity: snack.quantity,
        unitPrice: snack.unitPrice,
        totalPrice: snack.totalPrice,
        snackOrderId: snack.snackOrderId,
        snackName: snack.snackName,
      })) ?? []),
    ];
  }
}
