export interface NotificationSender<T> {
  send(t: T): Promise<void>;
}