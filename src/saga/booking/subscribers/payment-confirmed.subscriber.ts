import { Subscriber } from '@shared/domain/Subscriber';
import { PaymentConfirmedPayload } from '@/saga/payload/payment-confirmed.payload';
import { DomainEvent } from '@shared/domain/domain.event';
import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { BookingSaga } from '@/saga/booking/saga/booking.saga';
import type { EventBus } from '@shared/domain/EventBus';

@Injectable()
export class PaymentConfirmedSubscriber
  implements Subscriber<PaymentConfirmedPayload>, OnModuleInit
{
  private logger = new Logger(PaymentConfirmedSubscriber.name);

  constructor(
    @Inject() private readonly saga: BookingSaga,
    @Inject('EVENT_BUS') private readonly eventBus: EventBus,
  ) {}

  async onModuleInit(): Promise<void> {
    // Subscribe to the confirmed payment events emitted by billing
    this.logger.log('Subscribing to sale.payment.confirmed.* events');
    // await this.eventBus.subscribe(this, 'sale.payment.confirmed.*');
    await this.eventBus.subscribe(this, 'payment.processed');
  }

  async handle(event: DomainEvent<PaymentConfirmedPayload>): Promise<void> {
    this.logger.log(
      '[PaymentConfirmedSubscriber] Handling payment confirmed event for customer: ' +
        event.payload?.customerId,
    );
    this.logger.debug('Payload completo: ', JSON.stringify(event.payload));
    await this.saga.onPaymentConfirmed(event);
  }
}
