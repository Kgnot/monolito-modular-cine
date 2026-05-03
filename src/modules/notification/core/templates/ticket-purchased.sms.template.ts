import type { TicketPurchasedNotificationPayload } from '@modules/notification/core/payloads/notification.payload';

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
