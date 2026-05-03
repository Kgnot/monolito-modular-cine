import { NotificationSender } from '@modules/notification/core/notify/sender/notification.sender';

export abstract class Notification<T> {

  protected notificationSender: NotificationSender<T>;

  protected constructor(notificationSender: NotificationSender<T>) {
    this.notificationSender = notificationSender;
  }

  public abstract notifyUser(message: T): Promise<void>;

}