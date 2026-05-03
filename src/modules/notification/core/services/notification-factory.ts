import type { DomainEvent } from '@shared/domain/domain.event';
import {
  NotificationPayloadFactory,
  SupportedNotificationPayload,
} from '@modules/notification/core/payloads/notification.payload';
import { NotificationTemplateRenderer } from '@modules/notification/core/templates/template-renderer';
import { HTML } from '@modules/notification/core/entity/html';
import { Email } from '@modules/notification/core/entity/email';
import type { SMSMessage } from '@modules/notification/core/channels/sms/sms.sender';

export class NotificationFactory {
  static fromEvent(event: DomainEvent): SupportedNotificationPayload {
    return NotificationPayloadFactory.fromEvent(event);
  }

  static async createEmail(event: DomainEvent, payload: SupportedNotificationPayload): Promise<Email> {
    const htmlRenderer = new NotificationTemplateRenderer('email');
    const html = await htmlRenderer.render(event);

    return Email.createCinePacho(
      payload.recipient.email ?? '',
      this.subjectByPayload(payload),
      this.textByPayload(payload),
      HTML.create(html),
    );
  }

  static async createSms(event: DomainEvent): Promise<SMSMessage> {
    const smsRenderer = new NotificationTemplateRenderer('sms');
    const text = await smsRenderer.render(event);
    const payload = NotificationPayloadFactory.fromEvent(event);

    return {
      to: payload.recipient.phone ?? '',
      text,
    };
  }

  private static subjectByPayload(payload: SupportedNotificationPayload): string {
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

  private static textByPayload(payload: SupportedNotificationPayload): string {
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
