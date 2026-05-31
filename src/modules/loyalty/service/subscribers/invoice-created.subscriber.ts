import { Injectable, Logger, OnModuleInit, Inject } from '@nestjs/common';
import { Subscriber } from '@shared/domain/Subscriber';
import { DomainEvent } from '@shared/domain/domain.event';
import { InvoiceCreatedPayload } from '@modules/billing/events/invoice-created.event';
import { type EventBus } from '@shared/domain/EventBus';
import { RedeemablePointService } from '../redeemablePoint.service';
import { CustomerService } from '../customer.service';

const POINTS_PER_TICKET = 10;
const POINTS_PER_SNACK = 5;
const POINTS_EXPIRY_MONTHS = 6;

@Injectable()
export class InvoiceCreatedSubscriber
  implements Subscriber<InvoiceCreatedPayload>, OnModuleInit
{
  private readonly logger = new Logger(InvoiceCreatedSubscriber.name);

  constructor(
    @Inject('EVENT_BUS') private readonly eventBus: EventBus,
    private readonly pointService: RedeemablePointService,
    private readonly customerService: CustomerService,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.eventBus.subscribe(this, 'invoice.created');
    this.logger.log('Subscribed to invoice.created events');
  }

  async handle(event: DomainEvent<InvoiceCreatedPayload>): Promise<void> {
    if (!event.payload) {
      return;
    }
    const { customer_id, tickets, snacks } = event.payload;
    this.logger.log(
      `[Loyalty] invoice.created recibido — customer: ${customer_id}`,
    );

    // Calcular puntos
    const ticketPoints = tickets.length * POINTS_PER_TICKET;
    const snackPoints = snacks.length * POINTS_PER_SNACK;
    const totalPoints = ticketPoints + snackPoints;

    if (totalPoints === 0) {
      this.logger.debug(
        `[Loyalty] Sin puntos que agregar para customer: ${customer_id}`,
      );
      return;
    }

    // Verificar que el customer existe
    const customer = await this.customerService.findById(customer_id);
    if (!customer) {
      this.logger.warn(
        `[Loyalty] Customer ${customer_id} no encontrado — puntos no agregados`,
      );
      return;
    }

    // Fecha de expiración: 6 meses desde hoy
    const expiresAt = new Date();
    expiresAt.setMonth(expiresAt.getMonth() + POINTS_EXPIRY_MONTHS);
    const expiresAtStr = expiresAt.toISOString().split('T')[0];

    await this.pointService.addPoints({
      customerId: customer_id,
      pointsEarned: totalPoints,
      expiresAt: expiresAtStr,
    });

    this.logger.log(
      `[Loyalty] ${totalPoints} puntos agregados a customer ${customer_id} ` +
        `(${tickets.length} boletas × ${POINTS_PER_TICKET} + ${snacks.length} snacks × ${POINTS_PER_SNACK})`,
    );
  }
}
