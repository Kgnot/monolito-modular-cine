import type { TicketPurchasedNotificationPayload } from '@modules/notification/core/payloads/notification.payload';

export const ticketPurchasedHtmlTemplate = (
  payload: TicketPurchasedNotificationPayload,
): string => {
  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Tu entrada - CinePacho</title>
</head>
<body style="margin:0;padding:0;background:#0d0d0d;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0d0d0d;padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#1a1a1a;border-radius:12px;overflow:hidden;border:1px solid #2a2a2a;">
        <tr>
          <td style="background:linear-gradient(135deg,#e50914,#b20710);padding:32px 40px;text-align:center;">
            <h1 style="margin:0;color:#ffffff;font-size:28px;font-weight:700;letter-spacing:2px;">CINEPACHO</h1>
            <p style="margin:8px 0 0;color:#ffcccc;font-size:14px;">Tu entrada esta lista</p>
          </td>
        </tr>
        <tr>
          <td style="padding:40px;">
            <p style="color:#cccccc;font-size:15px;margin:0 0 28px;">
              Todo listo. Aqui esta tu entrada. Presentala en puerta, en digital o impresa.
            </p>
            <table width="100%" cellpadding="0" cellspacing="0"
              style="background:#111111;border:1px dashed #e50914;border-radius:10px;overflow:hidden;margin-bottom:32px;">
              <tr>
                <td style="padding:24px 28px;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td width="60%">
                        <p style="margin:0 0 4px;color:#888888;font-size:11px;text-transform:uppercase;letter-spacing:1px;">Numero de venta</p>
                        <p style="margin:0 0 18px;color:#ffffff;font-size:14px;font-family:monospace;">${payload.data.saleId}</p>
                        <p style="margin:0 0 4px;color:#888888;font-size:11px;text-transform:uppercase;letter-spacing:1px;">Asiento</p>
                        <p style="margin:0 0 18px;color:#ffffff;font-size:14px;font-family:monospace;">${payload.data.showSeatId}</p>
                        <p style="margin:0 0 4px;color:#888888;font-size:11px;text-transform:uppercase;letter-spacing:1px;">Cliente</p>
                        <p style="margin:0;color:#ffffff;font-size:14px;font-family:monospace;">${payload.recipient.customerId}</p>
                      </td>
                      <td width="40%" style="text-align:center;vertical-align:middle;">
                        <img src="${payload.data.qrCode}"
                          alt="Codigo QR de entrada"
                          width="130" height="130"
                          style="display:block;margin:0 auto;border:4px solid #e50914;border-radius:8px;" />
                        <p style="margin:8px 0 0;color:#666666;font-size:11px;">Escanear en puerta</p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
            <p style="color:#555555;font-size:12px;margin:0;text-align:center;">
              Si tienes dudas escribenos. Disfruta la funcion.
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>
  `.trim();
};
