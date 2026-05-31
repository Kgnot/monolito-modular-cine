import { Inject, Injectable, Logger } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import * as ports from '@/saga/ports';
import { SagaStep } from '@/saga/booking/saga/base/saga.step';
import { BookingContext } from '@/saga/booking/saga/context/booking.context';
import { InvalidSagaDataException } from '@/saga/booking/error/booking.error';

@Injectable()
export class CreateSeatTicketsStep extends SagaStep {
  private readonly logger = new Logger(CreateSeatTicketsStep.name);

  constructor(
    @Inject(ports.SAGA_TICKET_OFFICE_PORT)
    private readonly ticketOffice: ports.TicketOfficePort,
  ) {
    super();
  }

  async execute(ctx: BookingContext): Promise<Result<BookingContext>> {
    if (!ctx.seats || ctx.seats.length === 0) return Result.ok(ctx);

    if (!ctx.saleId) {
      return Result.error(new InvalidSagaDataException('saleId is required in CreateSeatTicketsStep'));
    }

    try {
      // TODO verificar si show puede ser vacio
      const created = await Promise.all(
        ctx.seats.map((seat) =>
          this.ticketOffice.createTicket(
            ctx.saleId!,
            ctx.show?.showId ?? '',
            ctx.customerId,
            seat.price ?? 0,
            ctx.city,
          ),
        ),
      );

      const seatsWithTickets = ctx.seats.map((seat, idx) => ({
        ...seat,
        ticketId: created[idx]?.id ?? undefined,
        qrCode: created[idx]?.qr_code ?? undefined,
      }));

      return Result.ok({ ...ctx, seats: seatsWithTickets });
    } catch (e) {
      this.logger.error(
        '[CreateSeatTicketsStep] Error creando tickets por asiento',
        e,
      );
      return Result.error(e);
    }
  }

  async compensate(ctx: BookingContext): Promise<void> {
    const created =
      ctx.seats
        ?.filter((s) => (s as any).ticketId)
        .map((s) => (s as any).ticketId) ?? [];
    if (created.length === 0) return;

    this.logger.warn(
      `[CreateSeatTicketsStep] Compensando — tickets creados: ${created.join(', ')}`,
    );

    await Promise.all(
      created.map((ticketId) => this.ticketOffice.cancelTicket(ticketId, ctx.city)),
    );
  }
}
