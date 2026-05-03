import { Inject, Module, OnModuleInit } from '@nestjs/common';
import { SharedKernelModule } from '@shared/infrastructure/shared-kernel.module';
import type { EventBus } from '@shared/domain/EventBus';
import { BookingSaga } from '@/saga/booking/saga/booking.saga';
import { PaymentConfirmedSubscriber } from '@/saga/booking/subscribers/payment-confirmed.subscriber';
import { SagaBookingController } from './booking/controller/saga-booking/saga-booking.controller';

@Module({
  imports: [
    SharedKernelModule.register('inmemory'),
  ],
  controllers: [ 
    SagaBookingController,
  ],
  providers: [BookingSaga, PaymentConfirmedSubscriber],
})
export class SagaModuleModule implements OnModuleInit {
  constructor(
    @Inject("EVENT_BUS") private readonly eventBus: EventBus,
    private readonly paymentConfirmedSub: PaymentConfirmedSubscriber,
  ) {
  }

  async onModuleInit() {
    await this.eventBus.subscribe(
      this.paymentConfirmedSub,
      'payment-confirmed',
    );
  }

}
