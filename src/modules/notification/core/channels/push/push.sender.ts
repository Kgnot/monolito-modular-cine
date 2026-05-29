import { Injectable, Logger } from '@nestjs/common';

export interface PushMessage {
  to: string;
  title: string;
  body: string;
}

@Injectable()
export class PushSender {
  private readonly logger = new Logger(PushSender.name);

  async send(message: PushMessage): Promise<void> {
    // Placeholder adapter for Firebase/APNS/OneSignal.
    this.logger.log(`Push queued to ${message.to}: ${message.title}`);
  }
}
