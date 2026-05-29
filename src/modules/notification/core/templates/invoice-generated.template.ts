import type { InvoiceGeneratedNotificationPayload } from '@modules/notification/core/payloads/notification.payload';

export const invoiceGeneratedHtmlTemplate = (
  payload: InvoiceGeneratedNotificationPayload,
): string => {
  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Factura generada - CinePacho</title>
</head>
<body style="margin:0;padding:0;background:#f6f7fb;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:24px 0;">
    <tr><td align="center">
      <table width="620" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:10px;border:1px solid #e4e6ef;overflow:hidden;">
        <tr>
          <td style="background:#121826;padding:24px 30px;">
            <h1 style="margin:0;color:#ffffff;font-size:24px;">Factura generada</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 30px;">
            <p style="margin:0 0 16px;color:#222;font-size:14px;">Hola ${payload.recipient.fullName ?? ''}, tu factura ya fue emitida.</p>
            <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
              <tr><td style="padding:10px 0;color:#6b7280;width:35%;">Nro. factura</td><td style="padding:10px 0;color:#111827;font-weight:600;">${payload.data.invoiceNumber ?? payload.data.invoiceId}</td></tr>
              <tr><td style="padding:10px 0;color:#6b7280;">Venta</td><td style="padding:10px 0;color:#111827;">${payload.data.saleId}</td></tr>
              <tr><td style="padding:10px 0;color:#6b7280;">Fecha</td><td style="padding:10px 0;color:#111827;">${payload.data.issuedAt ?? payload.context.occurredOn}</td></tr>
              <tr><td style="padding:10px 0;color:#6b7280;">Medio de pago</td><td style="padding:10px 0;color:#111827;">${payload.data.paymentMethod ?? 'No informado'}</td></tr>
              <tr><td style="padding:10px 0;color:#6b7280;">Total</td><td style="padding:10px 0;color:#111827;font-size:18px;font-weight:700;">$${payload.data.total.toFixed(2)}</td></tr>
            </table>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>
  `.trim();
};
