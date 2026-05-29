import { Inject, Injectable, Logger } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import * as ports from '@/saga/ports';
import { SagaStep } from '@/saga/booking/saga/base/saga.step';
import { BookingContext } from '@/saga/booking/saga/context/booking.context';

@Injectable()
export class CreateSnackOrderStep extends SagaStep {
  private readonly logger = new Logger(CreateSnackOrderStep.name);

  constructor(
    @Inject(ports.SAGA_CONCESSIONS_PORT)
    private readonly concessions: ports.ConcessionsPort,
  ) {
    super();
  }

  async execute(ctx: BookingContext): Promise<Result<BookingContext>> {
    // paso opcional — si no hay snacks se continúa sin modificar el contexto
    if (!ctx.snacks?.length) return Result.ok(ctx);

    const snackItems = ctx.snacks.map((snack) => ({
      snackId: snack.snackId,
      quantity: snack.quantity,
      inventoryId: snack.inventoryId,
      unitPrice: snack.unitPrice.toString(),
    }));

    const result = await this.concessions.createOrder(
      ctx.city,
      ctx.show!.multiplex.multiplexId,
      1,
      snackItems,
    );

    if (result.isError()) {
      this.logger.error('[CreateSnackOrderStep] Error creando orden de snacks', result.getError());
      return Result.error(result.getError());
    }

    const { orderId } = result.getValue();

    // propagamos el orderId a cada snack para que los pasos posteriores puedan referenciarlo
    return Result.ok({
      ...ctx,
      snacks: ctx.snacks.map((s) => ({ ...s, snackOrderId: orderId })),
    });
  }

  /**
   * Compensación: cancelar la orden de snacks si un paso posterior falla.
   */
  async compensate(ctx: BookingContext): Promise<void> {
    const orderId = ctx.snacks?.[0]?.snackOrderId;
    if (!orderId) return;

    this.logger.warn(`[CreateSnackOrderStep] Compensando — cancelando snack order ${orderId}`);
    // await this.concessions.cancelOrder(ctx.city, orderId); // TODO tengo que hacer esto
  }
}