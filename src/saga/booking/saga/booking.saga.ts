import { Inject, Injectable, Logger } from '@nestjs/common';
import {
  SAGA_GEO_REPOSITORY_FACTORY_TOKEN,
  type SagaGeoRepositoryFactory,
} from '@/saga/booking/persistence/factory/saga-geo-repository.factory';
import { CreateSaleStep } from '@/saga/booking/saga/steps/create-sale.step';
import { ReserveSeatsStep } from '@/saga/booking/saga/steps/reserve-seat.step';
import { CreateSnackOrderStep } from '@/saga/booking/saga/steps/create-snack-order.step';
import { CreateInvoiceStep } from '@/saga/booking/saga/steps/create-invoice.step';
import { CreateTicketStep } from '@/saga/booking/saga/steps/create-ticket.step';
import { CreateSeatTicketsStep } from '@/saga/booking/saga/steps/create-seat-tickets.step';
import { PublishEventStep } from '@/saga/booking/saga/steps/publish-event.step';
import { BookingContext } from '@/saga/booking/saga/context/booking.context';
import { BookingCommand } from '@/saga/booking/saga/booking.command';
import { DomainEvent } from '@shared/domain/domain.event';
import { PaymentConfirmedPayload } from '@/saga/payload/payment-confirmed.payload';
import { SagaStep } from '@/saga/booking/saga/base/saga.step';
import { SagaOrderRepository } from '../persistence/repository/sagaOrderRepository';
import { SagaOrderEntity } from '../persistence/entity/saga-order.entity';
import { SagaOrderState } from '@/saga/booking/domain/saga.types';
import { randomUUID } from 'crypto';
import * as ports from '@/saga/ports';
import {
  ActiveSagaAlreadyCompletedException,
  ActiveSagaNotFoundException,
  InvalidPaymentConfirmedEventException,
  InvalidSagaDataException,
} from '@/saga/booking/error/booking.error';

@Injectable()
export class BookingSaga {
  private readonly logger = new Logger(BookingSaga.name);

  constructor(
    @Inject(SAGA_GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly repositoryFactory: SagaGeoRepositoryFactory,
    private readonly createSaleStep: CreateSaleStep,
    private readonly reserveSeatsStep: ReserveSeatsStep,
    private readonly createSnackOrderStep: CreateSnackOrderStep,
    private readonly createInvoiceStep: CreateInvoiceStep,
    private readonly createTicketStep: CreateTicketStep,
    private readonly createSeatTicketsStep: CreateSeatTicketsStep,
    private readonly publishEventStep: PublishEventStep,
    @Inject(ports.SAGA_SCHEDULING_PORT)
    private readonly scheduling: ports.SchedulingPort,
  ) {}

  // ─── Flujo 1: inicio del saga ────────────────────────────────────────────────

  async execute(cmd: BookingCommand): Promise<void> {
    this.logger.log(`[SAGA] Iniciando booking — city: ${cmd.city}, customer: ${cmd.sagaCustomer.customerId}`);

    const ctx: BookingContext = {
      city: cmd.city,
      customerId: cmd.sagaCustomer.customerId,
      customer: cmd.sagaCustomer,
      show: cmd.sagaShow,
      seats: cmd.sagaSeats,
      snacks: cmd.sagaSnacks,
    };

    const repo = this.repositoryFactory.forCity(cmd.city).sagaOrderRepository();

    // Paso 1: crear la venta
    const ctxAfterSale = await this._run([this.createSaleStep], ctx);

    if (!ctxAfterSale.saleId) {
      throw new InvalidSagaDataException('saleId is required after createSaleStep');
    }

    // Paso 2: persistir el saga con toda la información disponible
    const now = new Date();
    const entity = new SagaOrderEntity();
    entity.id = randomUUID();
    entity.saleId = ctxAfterSale.saleId;
    entity.customerId = ctxAfterSale.customer!.customerId;
    entity.state = 'CREATED';
    entity.city = ctxAfterSale.city;
    entity.data = {
      city: ctxAfterSale.city,
      saleId: ctxAfterSale.saleId,
      customer: ctxAfterSale.customer,
      show: ctxAfterSale.show,
      seat: ctxAfterSale.seats,
      snacks: ctxAfterSale.snacks ?? [],
      state: 'CREATED',
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    };
    entity.createdAt = now;
    entity.updatedAt = now;

    const saved = await repo.save(entity);
    this.logger.log(`[SAGA] Saga persistido — id: ${saved.id}`);

    ctxAfterSale.sagaId = saved.id;

    // Paso 3: reservar asientos
    await this._run([this.reserveSeatsStep], ctxAfterSale, repo);
  }

  // ─── Flujo 2: confirmación de pago ───────────────────────────────────────────

  async onPaymentConfirmed(event: DomainEvent<PaymentConfirmedPayload>): Promise<void> {
    const { customerId, payment, city } = this._guardPayment(event);
    this.logger.log(`[SAGA] onPaymentConfirmed — customer: ${customerId}, city: ${city}`);

    const repo = this.repositoryFactory.forCity(city).sagaOrderRepository();
    const sagaEntity = await this._findActiveSaga(repo, payment.sale_id); // ← sale_id

    const data = sagaEntity.data as Record<string, any>;

    const ctx: BookingContext = {
      city,
      customerId: data.customer.customerId,
      customer: data.customer,
      sagaId: sagaEntity.id,
      payment,
      show: data.show,
      seats: data.seat,
      snacks: data.snacks,
      saleId: sagaEntity.saleId,
    };

    // Confirmar asientos al recibir el pago: marcar como SOLD y borrar la reservación
    try {
      if (ctx.seats?.length) {
        this.logger.debug('[SAGA] Confirmando asientos tras pago');
        await Promise.all(
          ctx.seats.map((seat) =>
            this.scheduling.confirmSeat(ctx.city, {
              showId: ctx.show!.showId,
              seatId: seat.seatId,
              customerId: ctx.customerId,
            }),
          ),
        );
      }
    } catch (e) {
      this.logger.error('[SAGA] Error confirmando asientos tras pago', e);
      await this._tryTransition(repo, ctx.sagaId, 'FAILED', {
        failureReason: String((e as any)?.message ?? e),
        failedAt: new Date().toISOString(),
      });
      throw e;
    }

    await this._run(
      [
        this.createSnackOrderStep,
        this.createInvoiceStep,
        // crear un ticket por cada asiento para permitir QR por ticket
        this.createSeatTicketsStep,
        this.publishEventStep,
      ],
      ctx,
      repo,
    );
  }

  // ─── Runner con compensación automática ─────────────────────────────────────

  private async _run(
    steps: SagaStep[],
    initialCtx: BookingContext,
    repo?: SagaOrderRepository,
  ): Promise<BookingContext> {
    let ctx = initialCtx;
    const executed: { step: SagaStep; ctx: BookingContext }[] = [];

    for (const step of steps) {
      this.logger.debug(`[SAGA] Ejecutando paso: ${step.constructor.name}`);
      const result = await step.execute(ctx);

      if (result.isError()) {
        this.logger.error(
          `[SAGA] Falló ${step.constructor.name} — iniciando compensación`,
          result.getError(),
        );

        await this._tryTransition(repo, ctx.sagaId, 'FAILED', {
          failureReason: String(result.getError()?.message ?? result.getError()),
          failedAt: new Date().toISOString(),
        });

        for (const { step: executedStep, ctx: ctxAtExecution } of [...executed].reverse()) {
          try {
            this.logger.warn(`[SAGA] Compensando ${executedStep.constructor.name}`);
            await executedStep.compensate(ctxAtExecution);
          } catch (compErr) {
            this.logger.error(`[SAGA] Error compensando ${executedStep.constructor.name}`, compErr);
          }
        }

        throw result.getError();
      }

      executed.push({ step, ctx });
      ctx = result.getValue();

      const { newState, patch } = this._resolveTransition(step, ctx);
      await this._tryTransition(repo, ctx.sagaId, newState, patch);
    }

    return ctx;
  }

  // ─── Helpers ─────────────────────────────────────────────────────────────────

  private _resolveTransition(
    step: SagaStep,
    ctx: BookingContext,
  ): { newState: SagaOrderState; patch: Record<string, any> } {
    const name = step.constructor.name;

    if (name === this.reserveSeatsStep.constructor.name) {
      return {
        newState: 'SEAT_RESERVED',
        patch: { seat: ctx.seats, reservedUntil: (ctx as any).reservedUntil },
      };
    }
    if (name === this.createSnackOrderStep.constructor.name) {
      return { newState: 'SNACK_ORDER_CREATED', patch: { snacks: ctx.snacks } };
    }
    if (name === this.createInvoiceStep.constructor.name) {
      return { newState: 'INVOICE_CREATED', patch: { invoice: (ctx as any).invoice } };
    }
    if (name === this.createSeatTicketsStep.constructor.name) {
      return { newState: 'TICKET_CREATED', patch: { seats: ctx.seats } };
    }
    if (name === this.publishEventStep.constructor.name) {
      return { newState: 'COMPLETED', patch: {} };
    }

    return { newState: 'PROCESSING', patch: {} };
  }

  private async _tryTransition(
    repo: SagaOrderRepository | undefined,
    sagaId: string | undefined,
    newState: SagaOrderState,
    patch: Record<string, any>,
  ): Promise<void> {
    if (!repo || !sagaId) return;
    try {
      await repo.transition(sagaId, newState, patch);
      this.logger.debug(`[SAGA] Transición → ${newState} (sagaId: ${sagaId})`);
    } catch (err) {
      this.logger.error(`[SAGA] Error en transición → ${newState}`, err);
    }
  }

  private _guardPayment(event: DomainEvent<PaymentConfirmedPayload>) {
    const payload = event.payload;
    if (!payload) {
      throw new InvalidPaymentConfirmedEventException('Payment confirmed event payload is required');
    }

    const { customerId, payment, city } = payload;
    if (!customerId) {
      throw new InvalidPaymentConfirmedEventException('customerId is required in payment confirmed event');
    }
    if (!payment) {
      throw new InvalidPaymentConfirmedEventException('payment is required in payment confirmed event');
    }
    if (!payment.sale_id) {
      throw new InvalidPaymentConfirmedEventException('payment.sale_id is required in payment confirmed event');
    }
    if (!city) {
      throw new InvalidPaymentConfirmedEventException('city is required in payment confirmed event');
    }
    return { customerId, payment, city };
  }

  private async _findActiveSaga(
    repo: SagaOrderRepository,
    saleId: string, // ← cambia el parámetro
  ): Promise<SagaOrderEntity> {
    const entity = await repo.findActiveBySaleId(saleId); // ← nuevo método
    this.logger.debug('findActiveSaga resultado: ', JSON.stringify(entity?.data));

    if (!entity) {
      this.logger.warn(`[SAGA] No hay saga activo para saleId: ${saleId}`);
      throw new ActiveSagaNotFoundException(saleId);
    }

    const data = entity.data as Record<string, any>;

    if (data.invoice) {
      this.logger.warn(`[SAGA] Invoice ya existe para saleId: ${saleId}`);
      throw new ActiveSagaAlreadyCompletedException(saleId);
    }

    if (!data.show?.multiplex?.multiplexId) {
      throw new InvalidSagaDataException('MultiplexId is required in saga data');
    }

    return entity;
  }
}