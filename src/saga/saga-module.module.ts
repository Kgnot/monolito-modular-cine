import { Inject, Module, OnModuleInit } from '@nestjs/common';
import { SharedKernelModule } from '@shared/infrastructure/shared-kernel.module';
import type { EventBus } from '@shared/domain/EventBus';
import { PaymentConfirmedSubscriber } from '@/saga/booking/subscribers/payment-confirmed.subscriber';

@Module({
  imports: [
    SharedKernelModule.register('inmemory'),
  ],
})
export class SagaModuleModule implements OnModuleInit {
  constructor(
    @Inject("EVENT_BUS")private readonly eventBus: EventBus,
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
