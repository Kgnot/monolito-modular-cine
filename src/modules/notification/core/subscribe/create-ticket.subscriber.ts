import { Subscriber } from '@shared/domain/Subscriber';
import { DomainEvent } from '@shared/domain/domain.event';
import { Inject, Injectable } from '@nestjs/common';
import type { EventBus } from '@shared/domain/EventBus';
import { NotificationService } from '@modules/notification/core/services/notification.service';


@Injectable()
export class CreateTicketSubscriber implements Subscriber {

  constructor(
    @Inject('EVENT_BUS') private readonly eventBus: EventBus,
    private readonly notificationService: NotificationService,
  ) {
  }

  async onModuleInit(): Promise<void> {
    await this.eventBus.subscribe(this, '#');
  }

  async handle(event: DomainEvent): Promise<void> {
    await this.notificationService.notify(event);
  }

}