import { Inject, Injectable, Logger } from '@nestjs/common';
import { SagaStep } from '@/saga/booking/saga/base/saga.step';
import { BookingContext } from '@/saga/booking/saga/context/booking.context';
import { Result } from '@shared/utils/Result';
import * as ports from '../../../ports';

@Injectable()
export class ReserveSeatsStep extends SagaStep {
  private readonly logger = new Logger(ReserveSeatsStep.name);
  private readonly reservationTtlSeconds = 10 * 60;

  constructor(
    @Inject(ports.SAGA_SCHEDULING_PORT)
    private readonly scheduling: ports.SchedulingPort,
  ) {
    super();
  }

  async execute(ctx: BookingContext): Promise<Result<BookingContext>> {
    try {
      this.logger.debug('seat id : ', ctx.seats);
      // creamos la reservacion de todas al tiempo
      const reservations = await Promise.all(
        ctx.seats!.map((seat) =>
          this.scheduling.holdSeat(ctx.city, {
            showId: ctx.show!.showId,
            seatId: seat.seatId,
            customerId: ctx.customerId,
            saleId: ctx.saleId ?? undefined,
            holdTtlSeconds: this.reservationTtlSeconds,
          }),
        ),
      );

      // creamos el reserve until
      const reservedUntil =
        reservations.find((r) => r.reservedUntil)?.reservedUntil ??
        new Date(Date.now() + this.reservationTtlSeconds * 1000).toISOString();

      return Result.ok({ ...ctx, reservedUntil });
    } catch (e) {
      this.logger.error('[ReserveSeatsStep] Error reservando asientos', e);
      return Result.error(e);
    }
  }

  async compensate(ctx: BookingContext): Promise<void> {
    if (!ctx.seats?.length) return;

    this.logger.warn('[ReserveSeatsStep] Compensando — liberando asientos');
    await Promise.all(
      ctx.seats.map(
        (seat) =>
          this.scheduling.releaseSeat(ctx.city, {
            showId: ctx.show!.showId,
            seatId: seat.seatId,
          }),
      ),
    );
  }
}
