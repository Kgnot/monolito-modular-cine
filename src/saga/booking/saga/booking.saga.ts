import { Inject, Injectable, Logger, Optional } from '@nestjs/common';
import { DomainEvent } from '@shared/domain/domain.event';
import { PaymentConfirmedPayload } from '@/saga/payload/payment-confirmed.payload';
import type { SagaOrderRepository } from '@/saga/booking/repository/sagaOrderRepository';
import * as ports from '@/saga/ports';
import { BookingCommand } from '@/saga/booking/saga/booking.command';
import { SagaBookingEntity } from '@/saga/booking/entity/saga.entity';
import type { EventBus } from '@shared/domain/EventBus';

@Injectable()
export class BookingSaga {
  private readonly logger = new Logger(BookingSaga.name);

  constructor(
    @Inject('EVENT_BUS') private readonly eventBus: EventBus,
    @Optional() @Inject() private readonly repo?: SagaOrderRepository,
    //ports
    @Optional() @Inject() private readonly scheduling?: ports.SchedulingPort,
    @Optional() @Inject() private readonly snackOrder?: ports.ConcessionsPort,
    @Optional() @Inject() private readonly billing?: ports.BillingPort,
    @Optional() @Inject() private readonly ticketOffice?: ports.TicketOfficePort,
  ) {
  }

  async execute(cmd: BookingCommand) {
    this.assertDependencies();

    // 1. Create saga:
    const saga = SagaBookingEntity.create();
    await this.repo!.save(saga);

    // 2. Create reservation
    const result = await Promise.all(
      cmd.sagaSeats.map(seat =>
        this.scheduling!.reserveSeat(
          cmd.sagaShow.showId,
          seat.seatId,
          cmd.sagaCustomer.customerId,
          5000,
        ),
      ),
    );

    if (!result) {
      throw new Error('Error reserving seats');
    }

    await this.repo!.transition(saga.id, 'SEAT_RESERVED', {
      city: cmd.city,
      customer: cmd.sagaCustomer,
      show: cmd.sagaShow,
      seat: cmd.sagaSeats,
      reservedUntil: (Date.now() + 5000).toString(),
      snacks: cmd.sagaSnacks,
    });

    // 3. wait payment
  }

  // Now payment confirmed
  async onPaymentConfirmed(event: DomainEvent<PaymentConfirmedPayload>): Promise<void> {
    this.assertDependencies();

    const { customerId, payment } = event.payload!;

    if (!payment) {
      this.logger.warn(`[SAGA] payment.confirmed: no payment info for customer ${customerId}`);
      throw new Error('Payment is required');
    }

    const saga: SagaBookingEntity | null = await this.repo!.findActiveByCustomerId(customerId);

    if (!saga) {
      this.logger.warn(`[SAGA] payment.confirmed: no active saga for customer ${customerId}`);
      return;
    }

    // idempotency check
    if (saga.data.invoice) {
      this.logger.warn(`[SAGA] invoice already created for customer ${customerId}`);
      return;
    }

    if (!saga.data.show?.multiplex?.multiplexId) {
      throw new Error('MultiplexId is required');
    }

    let snacksUpdated = saga.data.snacks;

    // ---------- 4. Create snack order (optional) ----------
    if (saga.data.snacks?.length) {
      const snackItems = saga.data.snacks.map(snack => ({
        snackId: snack.snackId,
        quantity: snack.quantity,
        inventoryId: snack.inventoryId,
        unitPrice: snack.unitPrice.toString(),
      }));

      const result = await this.snackOrder!.createOrder(
        saga.data.city,
        saga.data.show.multiplex.multiplexId,
        1,
        snackItems,
      );

      if (result.isError()) {
        this.logger.error('[SAGA] Error creating snack order', result.getError());
        throw result.getError();
      }

      const { orderId } = result.getValue();

      snacksUpdated = saga.data.snacks.map(snack => ({
        ...snack,
        snackOrderId: orderId,
      }));

      await this.repo!.transition(saga.id, 'SNACK_ORDER_CREATED', {
        ...saga.data,
        snacks: snacksUpdated,
      });
    }

    // ---------- 5. Build invoice items ----------
    const items = this._getItemsInvoice({
      ...saga,
      data: {
        ...saga.data,
        snacks: snacksUpdated,
      },
    } as SagaBookingEntity);

    const invoicePayment = {
      methodId: payment.paymentMethod.id,
      statusId: 1,
      amount: payment.amount,
    };

    let invoice: ports.InvoiceResponse;

    // ---------- 6. Create invoice ----------
    try {
      invoice = await this.billing!.createInvoiceWithPayment(
        saga.data.city,
        saga.data.customer.customerId,
        saga.computeTotalBooking(),
        items,
        invoicePayment,
      );

      await this.repo!.transition(saga.id, 'INVOICE_CREATED', {
        ...saga.data,
        invoice: {
          invoiceId: invoice.id,
          invoiceNumber: invoice.invoiceNumber,
        },
      });

    } catch (err) {
      this.logger.error('[SAGA] Invoice creation failed', err);
      throw err;
    }

    // ---------- 7. Create ticket ----------
    try {
      const showSeat = await this.scheduling!.getShowById(
        saga.data.show.showId,
        saga.data.city,
      );

      const ticket = await this.ticketOffice!.createTicket(
        saga.data.saleId,
        showSeat.showId,
        saga.data.customer.customerId,
        saga.data.seat?.reduce((sum, seat) => sum + seat.price, 0) || 0,
      );

      await this.repo!.transition(saga.id, 'TICKET_CREATED', {
        ...saga.data,
        ticket: {
          ticketId: ticket.id,
          qrCode: ticket.qr_code,
        },
      });

    } catch (err) {
      this.logger.error('[SAGA] Ticket creation failed AFTER invoice', err);

      // compensation placeholder
      // example:
      // await this.billing.cancelInvoice(invoice.id);

      throw err;
    }

    // ---------- 8. Completed ----------
    await this.repo!.transition(saga.id, 'COMPLETED', saga.data);

    // ---------- 9. Notify ----------
    this.eventBus.publish({
      eventId: saga.id,
      eventType: 'ticket.purchased',
      occurredOn: new Date(),
      payload: {
        customerId: saga.data.customer.customerId,
        customerName: saga.data.customer.name,
        customerEmail: saga.data.customer.email,
        customerPhone: saga.data.customer.phone || '',
        saleId: saga.data.saleId || '',
        ticketId: saga.data.ticket?.ticketId || '',
        showSeatId: saga.data.seat?.[0]?.seatId || '',
        qrCode: saga.data.ticket?.qrCode || '',
        movieTitle: saga.data.show?.title || '',
        branchName: saga.data.show?.multiplex.name || '', // mirar el tema de branch porque también puede venir
        startAt: saga.data.show?.date || '',
        total: saga.computeTotalBooking(),
      },
    } as any);
  }

  // transform snacks and tickets to invoice items
  private _getItemsInvoice(saga: SagaBookingEntity): ports.InvoiceItem[] {
    return [
      ...(saga.data.seat?.map(seat => ({
        typeId: 2,
        quantity: 1,
        unitPrice: seat.price,
        totalPrice: seat.price,
        ticketId: seat.seatId,
      })) || []),

      ...(saga.data.snacks?.map(snack => ({
        typeId: 1,
        quantity: snack.quantity,
        unitPrice: snack.unitPrice,
        totalPrice: snack.totalPrice,
        snackOrderId: snack.snackOrderId,
        snackName: snack.snackName,
      })) || []),
    ];
  }

  private assertDependencies(): void {
    if (!this.repo || !this.scheduling || !this.snackOrder || !this.billing || !this.ticketOffice) {
      throw new Error('BookingSaga adapters are not configured in SagaModuleModule');
    }
  }
}