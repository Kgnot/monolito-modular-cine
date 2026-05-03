import { Inject, Injectable, Logger } from '@nestjs/common';
import { DomainEvent } from '@shared/domain/domain.event';
import { PaymentConfirmedPayload } from '@/saga/payload/payment-confirmed.payload';
import type { SagaOrderRepository } from '@/saga/booking/repository/sagaOrderRepository';
import type {
  BillingPort,
  PaymentPort,
  SchedulingPort,
  TicketOfficePort,
  BranchesPort,
  SnackOrderPort,
} from '@/saga/ports';
import { BookingCommand } from '@/saga/booking/saga/booking.command';
import { SagaBookingEntity } from '@/saga/booking/entity/saga.entity';

@Injectable()
export class BookingSaga {
  private readonly logger = new Logger(BookingSaga.name); // mirar como es el pino-logger

  constructor(
    @Inject() private readonly repo: SagaOrderRepository,
    //ports
    @Inject() private readonly scheduling: SchedulingPort,
    @Inject() private readonly snackOrder: SnackOrderPort,
    @Inject() private readonly payment: PaymentPort,
    @Inject() private readonly billing: BillingPort,
    @Inject() private readonly branches: BranchesPort,
    @Inject() private readonly ticketOffice: TicketOfficePort,
  ) {
  }

  async execute(cmd: BookingCommand) {
    // 1. Create saga:
    const saga = SagaBookingEntity.create();
    await this.repo.save(saga);
    // 2. Create reservation
    const result = await Promise.all(cmd
      .sagaSeats
      .map(seat => this.scheduling
        .reserveSeat(
          cmd.sagaShow.showId,
          seat.seatId,
          cmd.sagaCustomer.customerId,
          5000),
      ));
    if (!result) {
      throw new Error('Error reserving seats');
    }
    await this.repo.transition(saga.id, 'SEAT_RESERVED',
      {
        city: cmd.city,
        customer: cmd.sagaCustomer,
        show: cmd.sagaShow,
        seat: cmd.sagaSeats,
        reservedUntil: (Date.now() + 5000).toString(), // five minutes
        snacks: cmd.sagaSnacks,
      });
    // 3. wait payment
    //...
  }

  // Now payment confirmed
  async onPaymentConfirmed(event: DomainEvent<PaymentConfirmedPayload>): Promise<void> {
    const { customerId, paymentMethod, paymentToken, amount } = event.payload!;
    const saga: SagaBookingEntity | null = await this.repo.findActiveByCustomerId(customerId);
    if (!saga) {
      this.logger.warn(`[SAGA] payment.confirmed: no active saga for customer ${customerId}`);
      return;
    }

  }

}