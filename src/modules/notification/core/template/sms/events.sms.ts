import {
  InvoiceGeneratedNotificationPayload,
  PointsEarnedNotificationPayload,
  TicketPurchasedNotificationPayload,
} from '@modules/notification/core/payloads/notification.payload';

export const ticketPurchasedSmsTemplate = (
  payload: TicketPurchasedNotificationPayload,
): string =>
  [
    'CinePacho: compra confirmada.',
    `Venta: ${payload.data.saleId}.`,
    `Asiento: ${payload.data.showSeatId}.`,
    payload.data.movieTitle ? `Pelicula: ${payload.data.movieTitle}.` : '',
  ]
    .filter(Boolean)
    .join(' ');

export const invoiceGeneratedSmsTemplate = (
  payload: InvoiceGeneratedNotificationPayload,
): string =>
  [
    'CinePacho: factura generada.',
    `Factura: ${payload.data.invoiceNumber ?? payload.data.invoiceId}.`,
    `Total: $${payload.data.total.toFixed(2)}.`,
  ].join(' ');

export const pointsEarnedSmsTemplate = (
  payload: PointsEarnedNotificationPayload,
): string =>
  [
    'CinePacho: puntos acreditados.',
    `Ganaste: ${payload.data.pointsEarned}.`,
    `Disponibles: ${payload.data.pointsAvailable}.`,
  ].join(' ');