import { Inject, Module, OnModuleInit } from '@nestjs/common';
import { SharedKernelModule } from '@shared/infrastructure/shared-kernel.module';
import { DatabaseModule } from '@database/database.module';
import { BillingModule } from '@/modules/billing/billing.module';
import { ConsessionsModule } from '@/modules/consessions/consessions.module';
import { TicketTOfficeModule } from '@/modules/ticket_office/ticket.office.module';
import { SagaOrderEntity } from '@/saga/booking/persistence/entity/saga-order.entity';
import {
  SAGA_GEO_REPOSITORY_FACTORY_TOKEN,
  SagaGeoRepositoryFactoryImpl,
} from '@/saga/booking/persistence/factory/saga-geo-repository.factory';
import type { EventBus } from '@shared/domain/EventBus';
import { BookingSaga } from '@/saga/booking/saga/booking.saga';
import { PaymentConfirmedSubscriber } from '@/saga/booking/subscribers/payment-confirmed.subscriber';
import {
  SAGA_BILLING_PORT,
  SAGA_CONCESSIONS_PORT,
  SAGA_SCHEDULING_PORT,
  SAGA_TICKET_OFFICE_PORT,
} from '@/saga/ports';
import { LocalBillingPortAdapter } from '@/saga/ports/adapters/local-billing-port.adapter';
import { LocalConcessionsPortAdapter } from '@/saga/ports/adapters/local-concessions-port.adapter';
import { LocalTicketOfficePortAdapter } from '@/saga/ports/adapters/local-ticket-office-port.adapter';
import { SagaBookingController } from './booking/controller/saga-booking/saga-booking.controller';
import { LocalSchedulingPortAdapter } from './ports/adapters/local-sheduling-port.adapter';
import { SchedulingModule } from '@modules/scheduling/scheduling.module';

@Module({
  imports: [
    SharedKernelModule.register('inmemory'),
    DatabaseModule.forFeature([SagaOrderEntity]),
    BillingModule,
    ConsessionsModule,
    TicketTOfficeModule,
    SchedulingModule
  ],
  controllers: [
    SagaBookingController,
  ],
  providers: [
    BookingSaga,
    SagaGeoRepositoryFactoryImpl,
    {
      provide: SAGA_GEO_REPOSITORY_FACTORY_TOKEN,
      useClass: SagaGeoRepositoryFactoryImpl,
    },
    PaymentConfirmedSubscriber,
    LocalBillingPortAdapter,
    LocalConcessionsPortAdapter,
    LocalTicketOfficePortAdapter,
    {
      provide: SAGA_BILLING_PORT,
      useClass: LocalBillingPortAdapter,
    },
    {
      provide: SAGA_SCHEDULING_PORT,
      useClass: LocalSchedulingPortAdapter,  // TODO | Falta por crear el modulo
    },
    {
      provide: SAGA_CONCESSIONS_PORT,
      useClass: LocalConcessionsPortAdapter,
    },
    {
      provide: SAGA_TICKET_OFFICE_PORT,
      useClass: LocalTicketOfficePortAdapter,
    },
    {
      provide: SAGA_SCHEDULING_PORT,
      useClass: LocalSchedulingPortAdapter
    }
  ],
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
