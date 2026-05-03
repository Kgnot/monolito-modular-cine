import { Injectable } from '@nestjs/common';
import { STMPGenericAdapter } from '@modules/notification/infra/email.infra';
import { Email } from '@modules/notification/core/entity/email';

@Injectable()
export class EmailSender {
  constructor(private readonly smtp: STMPGenericAdapter) {}

  async send(email: Email): Promise<void> {
    await this.smtp.sendMail(email);
  }
}
