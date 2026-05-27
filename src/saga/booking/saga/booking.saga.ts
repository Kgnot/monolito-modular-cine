import { Inject, Injectable, Logger } from '@nestjs/common';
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
import { SAGA_SCHEDULING_PORT } from '@/saga/ports';
import { Result } from '@shared/utils/Result';

@Injectable()
export class BookingSaga {
  private readonly logger = new Logger(BookingSaga.name);
  private readonly reservationTtlSeconds = 10 * 60;

  constructor(
    @Inject('EVENT_BUS') private readonly eventBus: EventBus,
    @Inject(SAGA_GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly repositoryFactory: SagaGeoRepositoryFactory,
    @Inject(ports.SAGA_CONCESSIONS_PORT)
    private readonly concessions: ports.ConcessionsPort,
    @Inject(ports.SAGA_BILLING_PORT)
    private readonly billing: ports.BillingPort,
    @Inject(ports.SAGA_TICKET_OFFICE_PORT)
    private readonly ticketOffice: ports.TicketOfficePort,
    @Inject(SAGA_SCHEDULING_PORT)
    private readonly scheduling: ports.SchedulingPort,
  ) {}

  // ─── Helpers ────────────────────────────────────────────────────────────────

  private getRepo(city: City): SagaOrderRepository {
    return this.repositoryFactory.forCity(city).sagaOrderRepository();
  }

  private async _reserveSeats(cmd: BookingCommand): Promise<Result<string>> {
    try {
      const reservations = await Promise.all(
        cmd.sagaSeats.map((seat) =>
          this.scheduling.holdSeat(cmd.city, {
            showId: cmd.sagaShow.showId,
            seatId: seat.seatId,
            customerId: cmd.sagaCustomer.customerId,
            holdTtlSeconds: this.reservationTtlSeconds,
          }),
        ),
      );
      const reservedUntil = reservations.find(
        (reservation) => reservation.reservedUntil,
      )?.reservedUntil;
      return Result.ok(
        reservedUntil ??
          new Date(
            Date.now() + this.reservationTtlSeconds * 1000,
          ).toISOString(),
      );
    } catch (e) {
      return Result.error(e);
    }
  }

  // ─── Step 1-3: init saga and save seats ──────────────────────────────

  async execute(cmd: BookingCommand): Promise<void> {
    this.logger.debug('Iniciamos el execute del saga');
    const repo = this.getRepo(cmd.city);

    let saleIdValue: string | null = null;
    let saga: SagaBookingEntity | null = null;
    // empezamos eun try
    try {
      const sale = await this.billing.createSale(
        cmd.city,
        cmd.sagaCustomer.customerId,
      );
      saleIdValue = sale.saleId;

      saga = SagaBookingEntity.create({
        city: cmd.city,
        customer: cmd.sagaCustomer,
        saleId: saleIdValue,
      });

      await repo.save(saga);

      const reserveResult = await this._reserveSeats(cmd);
      if (reserveResult.isError()) throw reserveResult.getError();

      const reservedUntil = reserveResult.getValue();

      await repo.transition(saga.id, 'SEAT_RESERVED', {
        city: cmd.city,
        customer: cmd.sagaCustomer,
        show: cmd.sagaShow,
        seat: cmd.sagaSeats,
        reservedUntil,
        snacks: cmd.sagaSnacks,
      });
    } catch (error) {
      // compensar billing (si existe operación)
      if (saleIdValue) {
        try {
          // await this.billing.cancelSale(cmd.city, saleIdValue); // TODO Crearlo
        } catch (compErr) {
          this.logger.error('[SAGA] execute - error compensando sale', compErr);
        }
      }
      // 2) marcar saga fallida (si alcanzó a guardarse)
      if (saga) {
        try {
          await repo.transition(saga.id, 'FAILED', {
            ...saga.data,
            failureReason:
              error instanceof Error ? error.message : String(error),
            failedAt: new Date().toISOString(),
          });
        } catch (markErr) {
          this.logger.error('[SAGA] execute - error marcando FAILED', markErr);
        }
      }

      throw error;
    }
  }

  // ─── Step 4-9: Confirmar pago ────────────────────────────────────────────────

  async onPaymentConfirmed(
    event: DomainEvent<PaymentConfirmedPayload>,
  ): Promise<void> {
    this.logger.debug('Entramos al payment');
    const { customerId, payment, city } = this._guardPayment(event);
    const repo = this.getRepo(city);
    this.logger.debug('Obtuvimos el repostorio de la ciudad correctamente');
    const saga = await this._findActiveSaga(repo, customerId);
    this.logger.debug('Obtuvimos el saga activo correctamente');
    if (!saga) return;

    const snacks = await this._createSnackOrder(saga);
    this.logger.debug('Obtuvimos los snacks correctamente');
    const invoice = await this._createInvoice(saga, payment, snacks);
    this.logger.debug('Creamos el invoice: ' + invoice.id);
    await this._createTicket(saga, invoice);

    await repo.transition(saga.id, 'COMPLETED', saga.data);

    this._publishTicketPurchased(saga);
  }

  // ─── Guardas y lookups ───────────────────────────────────────────────────────

  private _guardPayment(event: DomainEvent<PaymentConfirmedPayload>) {
    const { customerId, payment, city } = event.payload!;

    if (!payment) {
      this.logger.warn(
        `[SAGA] payment.confirmed: no payment info for customer ${customerId}`,
      );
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
      this.logger.warn(
        `[SAGA] payment.confirmed: no active saga for customer ${customerId}`,
      );
      return null;
    }

    // idempotencia: ya se procesó
    if (saga.data.invoice) {
      this.logger.warn(
        `[SAGA] invoice already created for customer ${customerId}`,
      );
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

    const snackItems = saga.data.snacks.map((snack) => ({
      snackId: snack.snackId,
      quantity: snack.quantity,
      inventoryId: snack.inventoryId,
      unitPrice: snack.unitPrice.toString(),
    }));
    this.logger.debug('Los snacksItems que intentamos: ', snackItems);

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

    const snacksUpdated = saga.data.snacks.map((snack) => ({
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

    const sagaWithSnacks: SagaBookingEntity = SagaBookingEntity.rehydrate(
      saga.id,
      {
        ...saga.data,
        snacks,
      },
    );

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
    _invoice: ports.InvoiceResponse,
  ): Promise<void> {
    const repo = this.getRepo(saga.data.city);

    try {
      const totalSeats =
        saga.data.seat?.reduce((sum, seat) => sum + seat.price, 0) ?? 0;

      this.logger.debug('total seats:', totalSeats);

      const ticket = await this.ticketOffice.createTicket(
        saga.data.saleId,
        saga.data.show!.showId,
        saga.data.customer.customerId,
        totalSeats,
        saga.data.city,
      );
      this.logger.debug('Se creo el tiquete.');
      await repo.transition(saga.id, 'TICKET_CREATED', {
        ...saga.data,
        ticket: {
          ticketId: ticket.id,
          qrCode: ticket.qr_code,
        },
      });
    } catch (err) {
      this.logger.error('[SAGA] Ticket creation failed AFTER invoice', err);
      this.logger.warn('No hay compensacion aun. Cayó en error');
      // TODO: compensación
      // await this.billing.cancelInvoice(invoice.id);

      throw err;
    }
  }

  // ─── Paso 9: Notificación ────────────────────────────────────────────────────

  private _publishTicketPurchased(saga: SagaBookingEntity): void {
    this.eventBus.publish([
      {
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
      },
    ]);
  }

  // ─── Helpers de mapeo ────────────────────────────────────────────────────────

  private _buildInvoiceItems(saga: SagaBookingEntity): ports.InvoiceItem[] {
    return [
      ...(saga.data.seat?.map((seat) => ({
        typeId: 2,
        quantity: 1,
        unitPrice: seat.price,
        totalPrice: seat.price,
        ticketId: seat.seatId,
      })) ?? []),
      ...(saga.data.snacks?.map((snack) => ({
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
