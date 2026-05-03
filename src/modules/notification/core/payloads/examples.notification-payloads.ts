import {
  InvoiceGeneratedNotificationPayload,
  PointsEarnedNotificationPayload,
  TicketPurchasedNotificationPayload,
} from '@modules/notification/core/payloads/notification.payload';

export const ticketPurchasedPayloadExample: TicketPurchasedNotificationPayload = {
  type: 'ticket.purchased',
  channels: ['email', 'sms'],
  recipient: {
    customerId: 'f9b95cc2-d9df-4f63-b68d-83f6bd2f3c3e',
    fullName: 'Juan Perez',
    email: 'juan.perez@email.com',
    phone: '+573001112233',
  },
  data: {
    saleId: '0f608dad-464f-40a4-aec2-14cdd522f2a0',
    ticketId: '35a40adb-5848-4b31-b987-3e455a14a8eb',
    showSeatId: 'fcb1bcf0-2055-4f43-838f-300b2f5de8df',
    qrCode: 'https://cdn.cinepacho.com/qr/35a40adb-5848-4b31-b987-3e455a14a8eb.png',
    movieTitle: 'Duna: Parte Dos',
    branchName: 'CinePacho Andino',
    startAt: '2026-05-03T19:30:00-05:00',
    total: 28500,
  },
  context: {
    eventId: 'evt-20260503-ticket-001',
    eventType: 'ticket.purchased',
    occurredOn: '2026-05-03T19:00:00-05:00',
  },
};

export const invoiceGeneratedPayloadExample: InvoiceGeneratedNotificationPayload = {
  type: 'invoice.generated',
  channels: ['email'],
  recipient: {
    customerId: 'f9b95cc2-d9df-4f63-b68d-83f6bd2f3c3e',
    fullName: 'Juan Perez',
    email: 'juan.perez@email.com',
  },
  data: {
    saleId: '0f608dad-464f-40a4-aec2-14cdd522f2a0',
    invoiceId: 'f53f082b-f1eb-4d2d-90b5-c4f7ae04f5f2',
    invoiceNumber: '2026-0001842',
    issuedAt: '2026-05-03T19:02:00-05:00',
    total: 28500,
    paymentMethod: 'card',
  },
  context: {
    eventId: 'evt-20260503-invoice-001',
    eventType: 'invoice.generated',
    occurredOn: '2026-05-03T19:02:00-05:00',
  },
};

export const pointsEarnedPayloadExample: PointsEarnedNotificationPayload = {
  type: 'loyalty.points.earned',
  channels: ['email', 'sms'],
  recipient: {
    customerId: 'f9b95cc2-d9df-4f63-b68d-83f6bd2f3c3e',
    fullName: 'Juan Perez',
    email: 'juan.perez@email.com',
    phone: '+573001112233',
  },
  data: {
    pointsEarned: 100,
    pointsAvailable: 640,
    earnedAt: '2026-05-03T19:02:00-05:00',
    expiresAt: '2027-05-03',
    reason: 'Compra de ticket',
  },
  context: {
    eventId: 'evt-20260503-points-001',
    eventType: 'loyalty.points.earned',
    occurredOn: '2026-05-03T19:02:00-05:00',
  },
};