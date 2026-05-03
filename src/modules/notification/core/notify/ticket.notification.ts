import { Notification } from '@modules/notification/core/notify/notification';
import { NotificationSender } from '@modules/notification/core/notify/sender/notification.sender';
import { CreateTicketEventPayload } from '@modules/notification/core/payloads/ticket-created.payload';


export class TicketNotification extends Notification<CreateTicketEventPayload> {

  constructor(notificationSender: NotificationSender<CreateTicketEventPayload>) {
    super(notificationSender);
  }

  async notifyUser(message: CreateTicketEventPayload): Promise<void> {
    await this.notificationSender.send(message);
  }
}