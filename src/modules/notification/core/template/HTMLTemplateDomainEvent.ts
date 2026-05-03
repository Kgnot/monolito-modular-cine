import { Template } from '@modules/notification/core/template/template';
import { DomainEvent } from '@shared/domain/domain.event';
import { ticketCreatedTemplate } from '@modules/notification/core/template/html/ticket-created';
import {
  NotificationChannel,
  NotificationPayloadFactory,
  SupportedNotificationPayload,
} from '@modules/notification/core/payloads/notification.payload';
import { invoiceGeneratedTemplate } from '@modules/notification/core/template/html/invoice-generated';
import { pointsEarnedTemplate } from '@modules/notification/core/template/html/points-earned';
import {
  invoiceGeneratedSmsTemplate,
  pointsEarnedSmsTemplate,
  ticketPurchasedSmsTemplate,
} from '@modules/notification/core/template/sms/events.sms';

export class HTMLTemplateDomainEvent implements Template<DomainEvent> {
  constructor(private readonly channel: NotificationChannel = 'email') {}

  private readonly patterns: Array<{
    pattern: RegExp;
    handler: (payload: SupportedNotificationPayload) => string;
  }> = [
    {
      pattern: /^ticket\.purchased$|^evento\.crear\.ticket$/,
      handler: (payload) =>
        this.channel === 'sms'
          ? ticketPurchasedSmsTemplate(payload as any)
          : ticketCreatedTemplate(payload as any),
    },
    {
      pattern: /^invoice\.generated$|^evento\.crear\.factura$/,
      handler: (payload) =>
        this.channel === 'sms'
          ? invoiceGeneratedSmsTemplate(payload as any)
          : invoiceGeneratedTemplate(payload as any),
    },
    {
      pattern: /^loyalty\.points\.earned$|^evento\.loyalty\.puntos\.ganados$/,
      handler: (payload) =>
        this.channel === 'sms'
          ? pointsEarnedSmsTemplate(payload as any)
          : pointsEarnedTemplate(payload as any),
    },
  ];

  render(event: DomainEvent): Promise<string> {
    const match = this.patterns.find((p) => p.pattern.test(event.eventType));
    if (!match) {
      return Promise.reject(
        new Error(`No template found for event type: ${event.constructor.name}`),
      );
    }
    const payload = NotificationPayloadFactory.fromEvent(event);
    const html = match.handler(payload);
    return Promise.resolve(html);
  }

}