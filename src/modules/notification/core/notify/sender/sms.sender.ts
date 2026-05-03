import { Injectable, Logger } from '@nestjs/common';
import { NotificationSender } from '@modules/notification/core/notify/sender/notification.sender';

export interface SMSMessage {
  to: string;
  text: string;
}

@Injectable()
export class SMSSender implements NotificationSender<SMSMessage> {
  private readonly logger = new Logger(SMSSender.name);

  async send(message: SMSMessage): Promise<void> {
    // Placeholder adapter: replace with Twilio/Infobip or any SMS provider.
    this.logger.log(`SMS queued to ${message.to}: ${message.text}`);
  }
}