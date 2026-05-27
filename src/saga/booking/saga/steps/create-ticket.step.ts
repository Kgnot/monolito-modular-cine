import { Inject, Injectable, Logger } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import * as ports from '@/saga/ports';
import { SagaStep } from '@/saga/booking/saga/base/saga.step';
import { BookingContext } from '@/saga/booking/saga/context/booking.context';


@Injectable()
export class CreateTicketStep extends SagaStep {
  private readonly logger = new Logger(CreateTicketStep.name);

  constructor(
    @Inject(ports.SAGA_TICKET_OFFICE_PORT)
    private readonly ticketOffice: ports.TicketOfficePort,
  ) {
    super();
  }

  async execute(ctx: BookingContext): Promise<Result<BookingContext>> {
    const totalSeats = ctx.seats?.reduce((sum, seat) => sum + seat.price, 0) ?? 0;

    try {
      const ticket = await this.ticketOffice.createTicket(
        ctx.saleId!,
        ctx.show!.showId,
        ctx.customerId,
        totalSeats,
        ctx.city,
      );

      return Result.ok({
        ...ctx,
        ticket: {
          ticketId: ticket.id,
          qrCode: ticket.qr_code,
        },
      });
    } catch (e) {
      this.logger.error('[CreateTicketStep] Error emitiendo ticket', e);
      return Result.error(e);
    }
  }

  /**
   * Compensación: anular el ticket emitido.
   */
  async compensate(ctx: BookingContext): Promise<void> {
    if (!ctx.ticket?.ticketId) return;

    this.logger.warn(`[CreateTicketStep] Compensando — anulando ticket ${ctx.ticket.ticketId}`);
    // await this.ticketOffice.cancelTicket(ctx.city, ctx.ticket.ticketId); // TODO: Deb hacer
  }
}