import { Subscriber } from '@shared/domain/Subscriber';
import { DomainEvent } from '@shared/domain/domain.event';
import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import type { EventBus } from '@shared/domain/EventBus';
import { NotificationService } from '@modules/notification/core/services/notification.service';


@Injectable()
export class CreateTicketSubscriber implements Subscriber, OnModuleInit {

  constructor(
    @Inject('EVENT_BUS') private readonly eventBus: EventBus,
    private readonly notificationService: NotificationService,
  ) {
  }

  async onModuleInit(): Promise<void> {
    await this.eventBus.subscribe(this, 'ticket.purchased'); // este sale del saga
    await this.eventBus.subscribe(this, 'evento.crear.ticket');
    await this.eventBus.subscribe(this, 'invoice.generated');
    await this.eventBus.subscribe(this, 'evento.crear.factura');
    await this.eventBus.subscribe(this, 'loyalty.points.earned');
    await this.eventBus.subscribe(this, 'evento.loyalty.puntos.ganados');
  }

  async handle(event: DomainEvent): Promise<void> {
    await this.notificationService.notify(event);
  }

}