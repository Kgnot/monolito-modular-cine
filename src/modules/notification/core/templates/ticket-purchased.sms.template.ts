import type { TicketPurchasedNotificationPayload } from '@modules/notification/core/payloads/notification.payload';

export const ticketPurchasedSmsTemplate = (
  payload: TicketPurchasedNotificationPayload,
): string =>
  (() => {
    const data = payload.data as any;

    return [
    'CinePacho: compra confirmada.',
    `Venta: ${data.saleId}.`,
    Array.isArray(data.tickets) && data.tickets.length
      ? `Boletos: ${data.tickets.map((t: any) => t.seatId).join(', ')}.`
      : data.showSeatId
        ? `Asiento: ${data.showSeatId}.`
        : '',
    Array.isArray(data.snacks) && data.snacks.length
      ? `Snacks: ${data.snacks.map((s: any) => `${s.snackName} x${s.quantity}`).join(', ')}.`
      : '',
    data.movieTitle ? `Pelicula: ${data.movieTitle}.` : '',
  ]
      .filter(Boolean)
      .join(' ');
  })();
