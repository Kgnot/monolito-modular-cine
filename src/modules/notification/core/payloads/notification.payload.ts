import { DomainEvent } from '@shared/domain/domain.event';

export type NotificationChannel = 'email' | 'sms' | 'push';

export interface NotificationRecipient {
  customerId: string;
  fullName?: string;
  email?: string;
  phone?: string;
}

export interface NotificationContext {
  eventId: string;
  eventType: string;
  occurredOn: string;
}

export interface NotificationPayload<TType extends string, TData> {
  type: TType;
  channels: NotificationChannel[];
  recipient: NotificationRecipient;
  data: TData;
  context: NotificationContext;
}

export interface TicketPurchasedData {
  saleId: string;
  ticketId?: string;
  showSeatId: string;
  qrCode: string;
  movieTitle?: string;
  branchName?: string;
  startAt?: string;
  total?: number;
}

export interface InvoiceGeneratedData {
  saleId: string;
  invoiceId: string;
  invoiceNumber?: string;
  issuedAt?: string;
  total: number;
  paymentMethod?: string;
}

export interface PointsEarnedData {
  pointsEarned: number;
  pointsAvailable: number;
  earnedAt?: string;
  expiresAt?: string;
  reason?: string;
}

export type TicketPurchasedNotificationPayload = NotificationPayload<
  'ticket.purchased',
  TicketPurchasedData
>;

export type InvoiceGeneratedNotificationPayload = NotificationPayload<
  'invoice.generated',
  InvoiceGeneratedData
>;

export type PointsEarnedNotificationPayload = NotificationPayload<
  'loyalty.points.earned',
  PointsEarnedData
>;

export type SupportedNotificationPayload =
  | TicketPurchasedNotificationPayload
  | InvoiceGeneratedNotificationPayload
  | PointsEarnedNotificationPayload;

type AnyPayload = Record<string, unknown>;

const asString = (value: unknown, fallback = ''): string =>
  typeof value === 'string' ? value : fallback;

const asNumber = (value: unknown, fallback = 0): number =>
  typeof value === 'number' ? value : fallback;

const mapContext = (event: DomainEvent): NotificationContext => ({
  eventId: event.eventId,
  eventType: event.eventType,
  occurredOn: event.occurredOn.toISOString(),
});

export class NotificationPayloadFactory {
  static fromEvent(event: DomainEvent): SupportedNotificationPayload {
    const payload = (event.payload ?? {}) as AnyPayload;
    switch (event.eventType) {
      case 'ticket.purchased':
      case 'evento.crear.ticket':
        return {
          type: 'ticket.purchased',
          channels: ['email', 'sms'],
          recipient: {
            customerId: asString(payload.customerId ?? payload.customer_id),
            fullName: asString(payload.customerName ?? payload.customer_name),
            email: asString(payload.customerEmail ?? payload.customer_email),
            phone: asString(payload.customerPhone ?? payload.customer_phone),
          },
          data: {
            saleId: asString(payload.saleId ?? payload.sale_id),
            ticketId: asString(payload.ticketId ?? payload.ticket_id),
            showSeatId: asString(payload.showSeatId ?? payload.show_seat_id),
            qrCode: asString(payload.qrCode ?? payload.qr_code),
            movieTitle: asString(payload.movieTitle ?? payload.movie_title),
            branchName: asString(payload.branchName ?? payload.branch_name),
            startAt: asString(payload.startAt ?? payload.start_at),
            total: asNumber(payload.total),
          },
          context: mapContext(event),
        };
      case 'invoice.generated':
      case 'evento.crear.factura':
        return {
          type: 'invoice.generated',
          channels: ['email'],
          recipient: {
            customerId: asString(payload.customerId ?? payload.customer_id),
            fullName: asString(payload.customerName ?? payload.customer_name),
            email: asString(payload.customerEmail ?? payload.customer_email),
            phone: asString(payload.customerPhone ?? payload.customer_phone),
          },
          data: {
            saleId: asString(payload.saleId ?? payload.sale_id),
            invoiceId: asString(payload.invoiceId ?? payload.invoice_id),
            invoiceNumber: asString(payload.invoiceNumber ?? payload.invoice_number),
            issuedAt: asString(payload.issuedAt ?? payload.issued_at),
            total: asNumber(payload.total),
            paymentMethod: asString(payload.paymentMethod ?? payload.payment_method),
          },
          context: mapContext(event),
        };
      case 'loyalty.points.earned':
      case 'evento.loyalty.puntos.ganados':
        return {
          type: 'loyalty.points.earned',
          channels: ['email', 'sms'],
          recipient: {
            customerId: asString(payload.customerId ?? payload.customer_id),
            fullName: asString(payload.customerName ?? payload.customer_name),
            email: asString(payload.customerEmail ?? payload.customer_email),
            phone: asString(payload.customerPhone ?? payload.customer_phone),
          },
          data: {
            pointsEarned: asNumber(payload.pointsEarned ?? payload.points_earned),
            pointsAvailable: asNumber(payload.pointsAvailable ?? payload.points_available),
            earnedAt: asString(payload.earnedAt ?? payload.earned_at),
            expiresAt: asString(payload.expiresAt ?? payload.expires_at),
            reason: asString(payload.reason),
          },
          context: mapContext(event),
        };
      default:
        throw new Error(`Unsupported notification event type: ${event.eventType}`);
    }
  }
}