import { Inject, Injectable, Logger } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import type { EventBus } from '@shared/domain/EventBus';
import { SagaStep } from '@/saga/booking/saga/base/saga.step';
import { BookingContext } from '@/saga/booking/saga/context/booking.context';
import { computeTotalFromContext } from '@/saga/booking/utils/booking.utils';

@Injectable()
export class PublishEventStep extends SagaStep {
  private readonly logger = new Logger(PublishEventStep.name);

  constructor(
    @Inject('EVENT_BUS')
    private readonly eventBus: EventBus,
  ) {
    super();
  }

  async execute(ctx: BookingContext): Promise<Result<BookingContext>> {
    try {
      const total = computeTotalFromContext(ctx);
      const tickets = (ctx.seats ?? []).map((seat) => ({
        seatId: seat.seatId,
        price: seat.price,
        ticketId: (seat as any).ticketId ?? undefined,
        qrCode: (seat as any).qrCode ?? undefined,
      }));

      const snacks = (ctx.snacks ?? []).map((snack) => ({
        snackOrderId: snack.snackOrderId,
        snackId: snack.snackId,
        snackName: snack.snackName,
        quantity: snack.quantity,
        unitPrice: snack.unitPrice,
        totalPrice: snack.totalPrice,
      }));

      await this.eventBus.publish([
        {
          eventId: ctx.sagaId!,
          eventType: 'ticket.purchased',
          occurredOn: new Date(),
          payload: {
            customerId: ctx.customerId,
            customerName: ctx.customer!.name,
            customerEmail: ctx.customer!.email,
            customerPhone: ctx.customer!.phone ?? '',
            saleId: ctx.saleId ?? '',
            // root-level ticketId/qrCode: prefer ctx.ticket (legacy), otherwise use first seat
            ticketId: ctx.ticket?.ticketId ?? (tickets[0]?.ticketId ?? ''),
            showSeatId: ctx.seats?.[0]?.seatId ?? '',
            qrCode: ctx.ticket?.qrCode ?? (tickets[0]?.qrCode ?? ''),
            movieTitle: ctx.show?.title ?? '',
            branchName: ctx.show?.multiplex.name ?? '',
            startAt: ctx.show?.date ?? '',
            show: ctx.show
              ? {
                  showId: ctx.show.showId,
                  title: ctx.show.title,
                  multiplexName: ctx.show.multiplex.name,
                  startAt: ctx.show.date,
                }
              : undefined,
            tickets,
            snacks,
            totalTickets: tickets.length,
            totalSnacks: snacks.length,
            total,
          },
        },
      ]);

      return Result.ok(ctx);
    } catch (e) {
      // fallo no crítico — el saga ya completó, solo loggear
      this.logger.error(
        '[PublishEventStep] Error publicando evento, saga ya completado',
        e,
      );
      return Result.ok(ctx);
    }
  }

  // no hay compensación: un evento publicado no se puede "despublicar"
}
