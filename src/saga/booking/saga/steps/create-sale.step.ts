import { Inject, Injectable, Logger } from '@nestjs/common';
import { SagaStep } from '@/saga/booking/saga/base/saga.step';
import { Result } from '@shared/utils/Result';
import { BookingContext } from '../context/booking.context';
import * as ports from '@/saga/ports';
/*
 *
 * Paso 1: Es crear la venta
 * */
@Injectable()
export class CreateSaleStep extends SagaStep {
  private readonly logger = new Logger(CreateSaleStep.name);

  constructor(
    @Inject(ports.SAGA_BILLING_PORT)
    private readonly billing: ports.BillingPort,
  ) {
    super();
  }

  async execute(ctx: BookingContext): Promise<Result<BookingContext>> {
    try {
      const sale = await this.billing.createSale(ctx.city, ctx.customerId);

      return Result.ok({ ...ctx, saleId: sale.saleId });
    } catch (e) {
      this.logger.error('[CreateSaleStep] Error creando la venta', e);
      return Result.error(e);
    }
  }

  async compensate(ctx: BookingContext): Promise<void> {
    if (!ctx.saleId) return;

    this.logger.warn(`[CreateSaleStep] Compensando — cancelando sale ${ctx.saleId}`);
    // await this.billing.cancelSale(ctx.city, ctx.saleId); TODO: implementar cancelación de venta
  }
}
