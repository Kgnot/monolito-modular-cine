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
import { PublishEventStep } from '@/saga/booking/saga/steps/publish-event.step';
import { BookingContext } from '@/saga/booking/saga/context/booking.context';
import { BookingCommand } from '@/saga/booking/saga/booking.command';
import { DomainEvent } from '@shared/domain/domain.event';
import { PaymentConfirmedPayload } from '@/saga/payload/payment-confirmed.payload';
import { SagaStep } from '@/saga/booking/saga/base/saga.step';
import { SagaOrderRepository } from '../persistence/repository/sagaOrderRepository';
import { SagaBookingEntity } from '@/saga/booking/domain/saga.domain';
import { SagaId } from '@/saga/booking/domain/saga.id';
import { SagaOrderState } from '@/saga/booking/domain/saga.types';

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
    private readonly publishEventStep: PublishEventStep,
  ) {}

  // ─── Flujo 1: inicio del saga (cmd del usuario) ──────────────────────────────

  async execute(cmd: BookingCommand): Promise<void> {
    const ctx: BookingContext = {
      city: cmd.city,
      customerId: cmd.sagaCustomer.customerId,
      customer: cmd.sagaCustomer,
      show: cmd.sagaShow,
      seats: cmd.sagaSeats,
      snacks: cmd.sagaSnacks,
    };

    // obtenemos el repo para persistir el saga
    const repo = this.repositoryFactory.forCity(cmd.city).sagaOrderRepository();

    // Ejecutamos el primer paso (crea la venta) — necesitamos el saleId para crear el saga
    let ctxAfterSale = await this._run([this.createSaleStep], ctx);

    // guardamos el saga en BD usando el saleId retornado
    if (!ctxAfterSale.saleId) {
      throw new Error('saleId is required to create saga');
    }

    const saga = SagaBookingEntity.create({ city: ctxAfterSale.city, customer: ctxAfterSale.customer!, saleId: ctxAfterSale.saleId });
    const saved = await repo.save(saga);
    // propagamos el id del saga al contexto para que los pasos posteriores puedan actualizarlo
    ctxAfterSale.sagaId = saved.id.value;

    // continuamos con el resto de pasos y persistimos transiciones
    await this._run([this.reserveSeatsStep], ctxAfterSale, repo);
  }

  // ─── Flujo 2: confirmación de pago ───────────────────────────────────────────

  async onPaymentConfirmed(event: DomainEvent<PaymentConfirmedPayload>): Promise<void> {
    const { customerId, payment, city } = this._guardPayment(event);
    const repo = this.repositoryFactory.forCity(city).sagaOrderRepository();
    const saga = await this._findActiveSaga(repo, customerId);
    if (!saga) return;

    const ctx: BookingContext = {
      city,
      customerId: saga.data.customer.customerId,
      customer: saga.data.customer,
      sagaId: saga.id.value,
      payment,
      show: saga.data.show,
      seats: saga.data.seat,
      snacks: saga.data.snacks,
      saleId: saga.data.saleId,
    };

    await this._run([
      this.createSnackOrderStep,
      this.createInvoiceStep,
      this.createTicketStep,
      this.publishEventStep,
    ], ctx, repo);
  }

  // ─── Runner con compensación automática ─────────────────────────────────────

  /**
   * Ejecuta los pasos en orden.
   * Si cualquier paso falla, llama compensate() en orden inverso
   * sobre todos los pasos que ya habían ejecutado exitosamente.
   * Devuelve el contexto final después de todos los pasos.
   */
  private async _run(steps: SagaStep[], initialCtx: BookingContext, repo?: SagaOrderRepository): Promise<BookingContext> {
    let ctx = initialCtx;
    const executed: { step: SagaStep; ctx: BookingContext }[] = [];

    for (const step of steps) {
      const result = await step.execute(ctx);

      if (result.isError()) {
        this.logger.error(`[SAGA] Falló ${step.constructor.name} — iniciando compensación`);
        // marcar saga como FAILED (si existe)
        try {
          if (repo && ctx.sagaId) {
            const sagaId = SagaId.rehydrate(ctx.sagaId);
            await repo.transition(sagaId, 'FAILED' as SagaOrderState, {
              failureReason: String(result.getError()),
              failedAt: new Date().toISOString(),
            });
          }
        } catch (terr) {
          this.logger.error('[SAGA] Error marcando saga como FAILED', terr);
        }
        // compensar en orden inverso con el contexto que tenía cada paso al ejecutar
        for (const { step: executedStep, ctx: ctxAtExecution } of [...executed].reverse()) {
          try {
            await executedStep.compensate(ctxAtExecution);
          } catch (compErr) {
            this.logger.error(
              `[SAGA] Error compensando ${executedStep.constructor.name}`,
              compErr,
            );
          }
        }

        throw result.getError();
      }

      // guardamos el snapshot del contexto en el momento de ejecución,
      // necesario para que compensate() tenga los ids correctos
      executed.push({ step, ctx });
      ctx = result.getValue();

      // persistir transición del saga (si estamos trabajando con uno)
      try {
        if (repo && ctx.sagaId) {
          const sagaId = SagaId.rehydrate(ctx.sagaId);
          let newState: SagaOrderState = 'PROCESSING';
          let patch: Partial<import('@/saga/booking/domain/saga.domain').SagaBookingData> = {};

          // determinar estado y patch según el paso
          const name = step.constructor.name;
            if (name === this.reserveSeatsStep.constructor.name) {
            newState = 'SEAT_RESERVED';
            patch = { seat: ctx.seats, reservedUntil: (ctx as any).reservedUntil } as any;
          } else if (name === this.createSnackOrderStep.constructor.name) {
            newState = 'SNACK_ORDER_CREATED';
            patch = { snacks: ctx.snacks } as any;
          } else if (name === this.createInvoiceStep.constructor.name) {
            newState = 'INVOICE_CREATED';
            patch = { invoice: ctx.invoice } as any;
          } else if (name === this.createTicketStep.constructor.name) {
            newState = 'TICKET_CREATED';
            patch = { ticket: ctx.ticket } as any;
          } else if (name === this.publishEventStep.constructor.name) {
            newState = 'COMPLETED';
            patch = {};
          }

          await repo.transition(sagaId, newState, patch as any);
        }
      } catch (terr) {
        this.logger.error('[SAGA] Error persistiendo transición del saga', terr);
      }
    }

    return ctx;
  }

  // ─── Guards ──────────────────────────────────────────────────────────────────

  private _guardPayment(event: DomainEvent<PaymentConfirmedPayload>) {
    const { customerId, payment, city } = event.payload!;
    if (!payment) throw new Error('Payment is required');
    if (!city) throw new Error('City is required in payment event');
    return { customerId, payment, city };
  }

  private async _findActiveSaga(repo: SagaOrderRepository, customerId: string) {
    const saga = await repo.findActiveByCustomerId(customerId);

    if (!saga) {
      this.logger.warn(`[SAGA] no active saga for customer ${customerId}`);
      return null;
    }
    // idempotencia: si ya tiene invoice, este evento ya fue procesado
    if (saga.data.invoice) {
      this.logger.warn(`[SAGA] invoice ya existe para customer ${customerId}`);
      return null;
    }
    if (!saga.data.show?.multiplex?.multiplexId) {
      throw new Error('MultiplexId is required');
    }

    return saga;
  }
}