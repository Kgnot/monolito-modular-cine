import { Inject, Injectable, Logger, Optional } from '@nestjs/common';
import { DomainEvent } from '@shared/domain/domain.event';
import { PaymentConfirmedPayload } from '@/saga/payload/payment-confirmed.payload';
import * as ports from '@/saga/ports';
import { BookingCommand } from '@/saga/booking/saga/booking.command';
import { SagaBookingEntity } from '@/saga/booking/entity/saga.entity';
import type { EventBus } from '@shared/domain/EventBus';
import {
  SAGA_GEO_REPOSITORY_FACTORY_TOKEN,
  type SagaGeoRepositoryFactory,
} from '@/saga/booking/persistence/factory/saga-geo-repository.factory';
import type { City } from '@database/region';
import { SagaOrderRepository } from '../repository/sagaOrderRepository';
import { SagaBookingSnacks } from '../entity/saga.types';

@Injectable()
export class BookingSaga {
  private readonly logger = new Logger(BookingSaga.name);

  constructor(
    @Inject('EVENT_BUS') private readonly eventBus: EventBus,
    @Inject(SAGA_GEO_REPOSITORY_FACTORY_TOKEN) private readonly repositoryFactory: SagaGeoRepositoryFactory,
    @Inject(ports.SAGA_CONCESSIONS_PORT) private readonly concessions: ports.ConcessionsPort,
    @Inject(ports.SAGA_BILLING_PORT) private readonly billing: ports.BillingPort,
    @Inject(ports.SAGA_TICKET_OFFICE_PORT) private readonly ticketOffice: ports.TicketOfficePort,
    @Optional() @Inject() private readonly scheduling?: ports.SchedulingPort,
  ) { }

  // ─── Helpers ────────────────────────────────────────────────────────────────

  private getRepo(city: City): SagaOrderRepository {
    return this.repositoryFactory.forCity(city).sagaOrderRepository();
  }

  // private assertDependencies(): void {
  //   if (!this.scheduling) {
  //     throw new Error('BookingSaga: SchedulingPort is not configured');
  //   }
  // }

  // ─── Step 1-3: init saga and save seats ──────────────────────────────

  async execute(cmd: BookingCommand): Promise<void> {
    // this.assertDependencies();
    const repo = this.getRepo(cmd.city);
    const saleId = await this.billing.createSale(cmd.city, cmd.sagaCustomer.customerId);
    const saga = SagaBookingEntity.create({
      city: cmd.city,
      customer: cmd.sagaCustomer,
      saleId: saleId.saleId,
    });
    await repo.save(saga);

    const reservations = await Promise.all(
      cmd.sagaSeats.map(seat =>
        this.scheduling!.reserveSeat(
          cmd.sagaShow.showId,
          seat.seatId,
          cmd.sagaCustomer.customerId,
          5000,
        ),
      ),
    );

    if (!reservations) {
      throw new Error('Error reserving seats');
    }

    await repo.transition(saga.id, 'SEAT_RESERVED', {
      city: cmd.city,
      customer: cmd.sagaCustomer,
      show: cmd.sagaShow,
      seat: cmd.sagaSeats,
      reservedUntil: new Date(Date.now() + 5000).toISOString(),
      snacks: cmd.sagaSnacks,
    });
  }

  // ─── Step 4-9: Confirmar pago ────────────────────────────────────────────────

  async onPaymentConfirmed(event: DomainEvent<PaymentConfirmedPayload>): Promise<void> {
    // this.assertDependencies();

    const { customerId, payment, city } = this._guardPayment(event);
    const repo = this.getRepo(city);

    const saga = await this._findActiveSaga(repo, customerId);
    if (!saga) return;

    const snacks = await this._createSnackOrder(saga);
    const invoice = await this._createInvoice(saga, payment, snacks);
    await this._createTicket(saga, invoice);

    await repo.transition(saga.id, 'COMPLETED', saga.data);

    this._publishTicketPurchased(saga);
  }

  // ─── Guardas y lookups ───────────────────────────────────────────────────────

  private _guardPayment(event: DomainEvent<PaymentConfirmedPayload>) {
    const { customerId, payment, city } = event.payload!;

    if (!payment) {
      this.logger.warn(`[SAGA] payment.confirmed: no payment info for customer ${customerId}`);
      throw new Error('Payment is required');
    }

    if (!city) {
      throw new Error('City is required in payment event');
    }

    return { customerId, payment, city };
  }

  private async _findActiveSaga(
    repo: SagaOrderRepository,
    customerId: string,
  ): Promise<SagaBookingEntity | null> {
    const saga = await repo.findActiveByCustomerId(customerId);

    if (!saga) {
      this.logger.warn(`[SAGA] payment.confirmed: no active saga for customer ${customerId}`);
      return null;
    }

    // idempotencia: ya se procesó
    if (saga.data.invoice) {
      this.logger.warn(`[SAGA] invoice already created for customer ${customerId}`);
      return null;
    }

    if (!saga.data.show?.multiplex?.multiplexId) {
      throw new Error('MultiplexId is required');
    }

    return saga;
  }

  // ─── Paso 4: Snacks (opcional) ───────────────────────────────────────────────

  private async _createSnackOrder(
    saga: SagaBookingEntity,
  ): Promise<SagaBookingSnacks[] | undefined> {
    if (!saga.data.snacks?.length) return saga.data.snacks;

    const repo = this.getRepo(saga.data.city);

    const snackItems = saga.data.snacks.map(snack => ({
      snackId: snack.snackId,
      quantity: snack.quantity,
      inventoryId: snack.inventoryId,
      unitPrice: snack.unitPrice.toString(),
    }));

    const result = await this.concessions.createOrder(
      saga.data.city,
      saga.data.show!.multiplex.multiplexId,
      1,
      snackItems,
    );

    if (result.isError()) {
      this.logger.error('[SAGA] Error creating snack order', result.getError());
      throw result.getError();
    }

    const { orderId } = result.getValue();

    const snacksUpdated = saga.data.snacks.map(snack => ({
      ...snack,
      snackOrderId: orderId,
    }));

    await repo.transition(saga.id, 'SNACK_ORDER_CREATED', {
      ...saga.data,
      snacks: snacksUpdated,
    });

    return snacksUpdated;
  }

  // ─── Paso 5-6: Invoice ───────────────────────────────────────────────────────

  private async _createInvoice(
    saga: SagaBookingEntity,
    payment: PaymentConfirmedPayload['payment'],
    snacks: SagaBookingSnacks[] | undefined,
  ): Promise<ports.InvoiceResponse> {
    const repo = this.getRepo(saga.data.city);

    const sagaWithSnacks: SagaBookingEntity = SagaBookingEntity.rehydrate(saga.id, {
      ...saga.data,
      snacks,
    });

    const items = this._buildInvoiceItems(sagaWithSnacks);

    const invoicePayment = {
      methodId: payment!.paymentMethod.id,
      statusId: 1,
      amount: payment!.amount,
    };

    try {
      const invoice = await this.billing.createInvoiceWithPayment(
        saga.data.city,
        saga.data.customer.customerId,
        sagaWithSnacks.computeTotalBooking(),
        items,
        invoicePayment,
      );

      await repo.transition(saga.id, 'INVOICE_CREATED', {
        ...saga.data,
        invoice: {
          invoiceId: invoice.id,
          invoiceNumber: invoice.invoiceNumber,
        },
      });

      return invoice;
    } catch (err) {
      this.logger.error('[SAGA] Invoice creation failed', err);
      throw err;
    }
  }

  // ─── Paso 7: Ticket ──────────────────────────────────────────────────────────

  private async _createTicket(
    saga: SagaBookingEntity,
    invoice: ports.InvoiceResponse,
  ): Promise<void> {
    const repo = this.getRepo(saga.data.city);

    try {
      const showSeat = await this.scheduling!.getShowById(
        saga.data.show!.showId,
        saga.data.city,
      );

      const totalSeats = saga.data.seat?.reduce((sum, seat) => sum + seat.price, 0) ?? 0;

      const ticket = await this.ticketOffice.createTicket(
        saga.data.saleId,
        showSeat.showId,
        saga.data.customer.customerId,
        totalSeats,
      );

      await repo.transition(saga.id, 'TICKET_CREATED', {
        ...saga.data,
        ticket: {
          ticketId: ticket.id,
          qrCode: ticket.qr_code,
        },
      });
    } catch (err) {
      this.logger.error('[SAGA] Ticket creation failed AFTER invoice', err);

      // TODO: compensación
      // await this.billing.cancelInvoice(invoice.id);

      throw err;
    }
  }

  // ─── Paso 9: Notificación ────────────────────────────────────────────────────

  private _publishTicketPurchased(saga: SagaBookingEntity): void {
    this.eventBus.publish([{
      eventId: saga.id.value,
      eventType: 'ticket.purchased',
      occurredOn: new Date(),
      payload: {
        customerId: saga.data.customer.customerId,
        customerName: saga.data.customer.name,
        customerEmail: saga.data.customer.email,
        customerPhone: saga.data.customer.phone ?? '',
        saleId: saga.data.saleId ?? '',
        ticketId: saga.data.ticket?.ticketId ?? '',
        showSeatId: saga.data.seat?.[0]?.seatId ?? '',
        qrCode: saga.data.ticket?.qrCode ?? '',
        movieTitle: saga.data.show?.title ?? '',
        branchName: saga.data.show?.multiplex.name ?? '',
        startAt: saga.data.show?.date ?? '',
        total: saga.computeTotalBooking(),
      },
    }]);
  }

  // ─── Helpers de mapeo ────────────────────────────────────────────────────────

  private _buildInvoiceItems(saga: SagaBookingEntity): ports.InvoiceItem[] {
    return [
      ...(saga.data.seat?.map(seat => ({
        typeId: 2,
        quantity: 1,
        unitPrice: seat.price,
        totalPrice: seat.price,
        ticketId: seat.seatId,
      })) ?? []),
      ...(saga.data.snacks?.map(snack => ({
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