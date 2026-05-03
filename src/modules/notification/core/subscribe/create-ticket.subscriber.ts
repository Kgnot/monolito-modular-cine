import { Subscriber } from '@shared/domain/Subscriber';
import { DomainEvent } from '@shared/domain/domain.event';
import { Inject, Injectable } from '@nestjs/common';
import type { EventBus } from '@shared/domain/EventBus';
import {
  NotificationPayloadFactory,
  SupportedNotificationPayload,
} from '@modules/notification/core/payloads/notification.payload';
import { HTMLTemplateDomainEvent } from '@modules/notification/core/template/HTMLTemplateDomainEvent';
import { EmailSender } from '@modules/notification/core/notify/sender/email.sender';
import { HTML } from '@modules/notification/core/entity/html';
import { Email } from '@modules/notification/core/entity/email';
import { SMSSender } from '@modules/notification/core/notify/sender/sms.sender';


@Injectable()
export class CreateTicketSubscriber implements Subscriber {

  constructor(
    @Inject('EVENT_BUS') private readonly eventBus: EventBus,
    private readonly emailSender: EmailSender,
    private readonly smsSender: SMSSender,
  ) {
  }

  async onModuleInit(): Promise<void> {
    await this.eventBus.subscribe(this, '#');
  }

  async handle(event: DomainEvent): Promise<void> {
    const payload = NotificationPayloadFactory.fromEvent(event);

    if (payload.channels.includes('email') && payload.recipient.email) {
      await this.sendEmailNotification(event, payload);
    }

    if (payload.channels.includes('sms') && payload.recipient.phone) {
      await this.sendSmsNotification(event, payload);
    }
  }

  private async sendEmailNotification(
    event: DomainEvent,
    payload: SupportedNotificationPayload,
  ): Promise<void> {
    const htmlRenderer = new HTMLTemplateDomainEvent('email');
    const html = await htmlRenderer.render(event);

    const email = Email.createCinePacho(
      payload.recipient.email ?? '',
      this.subjectByPayload(payload),
      this.textByPayload(payload),
      HTML.create(html),
    );
    await this.emailSender.send(email);
  }

  private async sendSmsNotification(
    event: DomainEvent,
    payload: SupportedNotificationPayload,
  ): Promise<void> {
    const smsRenderer = new HTMLTemplateDomainEvent('sms');
    const text = await smsRenderer.render(event);

    await this.smsSender.send({
      to: payload.recipient.phone ?? '',
      text,
    });
  }

  private subjectByPayload(payload: SupportedNotificationPayload): string {
    switch (payload.type) {
      case 'ticket.purchased':
        return 'Tu ticket fue comprado';
      case 'invoice.generated':
        return 'Tu factura fue generada';
      case 'loyalty.points.earned':
        return 'Ganaste puntos en CinePacho';
      default:
        return 'Notificacion CinePacho';
    }
  }

  private textByPayload(payload: SupportedNotificationPayload): string {
    switch (payload.type) {
      case 'ticket.purchased':
        return `Tu compra fue confirmada. Venta: ${payload.data.saleId}.`;
      case 'invoice.generated':
        return `Tu factura ${payload.data.invoiceNumber ?? payload.data.invoiceId} fue generada.`;
      case 'loyalty.points.earned':
        return `Ganaste ${payload.data.pointsEarned} puntos. Disponibles: ${payload.data.pointsAvailable}.`;
      default:
        return 'Notificacion CinePacho';
    }

  }

}