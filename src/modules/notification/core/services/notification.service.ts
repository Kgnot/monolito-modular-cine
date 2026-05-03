import { Injectable } from '@nestjs/common';
import type { DomainEvent } from '@shared/domain/domain.event';
import { EmailSender } from '@modules/notification/core/channels/email/email.sender';
import { SMSSender } from '@modules/notification/core/channels/sms/sms.sender';
import { NotificationFactory } from '@modules/notification/core/services/notification-factory';

@Injectable()
export class NotificationService {
  constructor(
    private readonly emailSender: EmailSender,
    private readonly smsSender: SMSSender,
  ) {}

  async notify(event: DomainEvent): Promise<void> {
    const payload = NotificationFactory.fromEvent(event);

    if (payload.channels.includes('email') && payload.recipient.email) {
      const email = await NotificationFactory.createEmail(event, payload);
      await this.emailSender.send(email);
    }

    if (payload.channels.includes('sms') && payload.recipient.phone) {
      const sms = await NotificationFactory.createSms(event);
      await this.smsSender.send(sms);
    }
  }
}
