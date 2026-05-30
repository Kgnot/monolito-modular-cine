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

    await this._run([
      this.createSaleStep,
      this.reserveSeatsStep,
    ], ctx);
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
    ], ctx);
  }

  // ─── Runner con compensación automática ─────────────────────────────────────

  /**
   * Ejecuta los pasos en orden.
   * Si cualquier paso falla, llama compensate() en orden inverso
   * sobre todos los pasos que ya habían ejecutado exitosamente.
   */
  private async _run(steps: SagaStep[], initialCtx: BookingContext): Promise<void> {
    let ctx = initialCtx;
    const executed: { step: SagaStep; ctx: BookingContext }[] = [];

    for (const step of steps) {
      const result = await step.execute(ctx);

      if (result.isError()) {
        this.logger.error(`[SAGA] Falló ${step.constructor.name} — iniciando compensación`);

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
    }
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