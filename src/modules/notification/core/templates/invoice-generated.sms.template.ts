import type { InvoiceGeneratedNotificationPayload } from '@modules/notification/core/payloads/notification.payload';

export const invoiceGeneratedSmsTemplate = (
  payload: InvoiceGeneratedNotificationPayload,
): string =>
  [
    'CinePacho: factura generada.',
    `Factura: ${payload.data.invoiceNumber ?? payload.data.invoiceId}.`,
    `Total: $${payload.data.total.toFixed(2)}.`,
  ].join(' ');
