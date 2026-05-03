import { Subscriber } from '@shared/domain/Subscriber';
import { PaymentConfirmedPayload } from '@/saga/payload/payment-confirmed.payload';
import { DomainEvent } from '@shared/domain/domain.event';
import { Inject, Injectable } from '@nestjs/common';
import { BookingSaga } from '@/saga/booking/saga/booking.saga';

@Injectable()
export class PaymentConfirmedSubscriber implements Subscriber<PaymentConfirmedPayload> {

  constructor(
    @Inject() private readonly saga: BookingSaga) {
  }

  async handle(event: DomainEvent<PaymentConfirmedPayload>): Promise<void> {
    await this.saga.onPaymentConfirmed(event);
  }
}