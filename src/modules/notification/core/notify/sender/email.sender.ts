import { NotificationSender } from '@modules/notification/core/notify/sender/notification.sender';
import { Injectable } from '@nestjs/common';
import { STMPGenericAdapter } from '@modules/notification/infra/email.infra';
import { Email } from '@modules/notification/core/entity/email';

@Injectable()
export class EmailSender implements NotificationSender<Email> {
  constructor(
    private readonly stmp: STMPGenericAdapter,
  ) {
  }

  async send(email: Email): Promise<void> {
    await this.stmp.sendMail(email);
  }

}
