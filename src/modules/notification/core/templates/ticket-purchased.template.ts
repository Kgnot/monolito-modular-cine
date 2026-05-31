import type { TicketPurchasedNotificationPayload } from '@modules/notification/core/payloads/notification.payload';

export const ticketPurchasedHtmlTemplate = (
  payload: TicketPurchasedNotificationPayload,
): string => {
  const data = payload.data as any;
  const tickets = (payload.data.tickets ?? []).length
    ? payload.data.tickets
    : data.showSeatId
      ? [{ seatId: data.showSeatId }]
      : [];
  const snacks = Array.isArray(data.snacks) ? data.snacks : [];

  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Tu entrada - CinePacho</title>
</head>
<body style="margin:0;padding:0;background:#0d0d0d;font-family:Georgia,serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0d0d0d;padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#111111;border-radius:14px;overflow:hidden;border:1px solid #1e1e1e;">

        <!-- HEADER -->
        <tr>
          <td style="background:#161616;padding:28px 40px;border-bottom:1px solid #1e1e1e;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="vertical-align:middle;">
                  <p style="margin:0;font-family:Georgia,serif;font-size:26px;font-weight:700;letter-spacing:3px;color:#ffffff;text-transform:uppercase;">CinePacho</p>
                  <p style="margin:4px 0 0;font-size:12px;color:#555555;letter-spacing:2px;text-transform:uppercase;">Tu entrada está lista</p>
                </td>
                <td style="text-align:right;vertical-align:middle;">
                  <span style="display:inline-block;background:#1e1a0e;border:1px solid #3d320a;border-radius:20px;padding:6px 14px;font-size:11px;font-weight:700;color:#c9941a;letter-spacing:1px;text-transform:uppercase;">★ Entrada confirmada</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- BODY -->
        <tr>
          <td style="padding:36px 40px;">

            <p style="color:#888888;font-size:14px;margin:0 0 32px;line-height:1.7;">
              Todo listo. Preséntala en puerta, en digital o impresa.
            </p>

            <!-- TICKET BLOCK -->
            <table width="100%" cellpadding="0" cellspacing="0"
              style="background:#0e0e0e;border:1px solid #1e1e1e;border-radius:12px;overflow:hidden;margin-bottom:28px;">

              <!-- Resumen de compra -->
              <tr>
                <td style="background:#161616;padding:12px 24px;border-bottom:1px solid #1a1a1a;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="font-size:10px;color:#444444;text-transform:uppercase;letter-spacing:2px;">Resumen de compra</td>
                      <td style="text-align:right;font-family:Arial,sans-serif;font-size:13px;color:#c9941a;">
                        ${tickets.length} boleto${tickets.length === 1 ? '' : 's'}${snacks.length ? ` · ${snacks.length} snack${snacks.length === 1 ? '' : 's'}` : ''}
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Ticket content -->
              <tr>
                <td style="padding:24px 24px 0;">

                  <!-- Boletos -->
                  <p style="margin:0 0 10px;color:#444444;font-size:10px;text-transform:uppercase;letter-spacing:2px;">Boletos adquiridos</p>
                  <table width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;border-collapse:collapse;">
                    ${tickets
    .map(
      (ticket: any, index: number) => `
                        <tr>
                          <td style="padding:9px 0;border-bottom:1px solid #161616;color:#dddddd;font-size:13px;">
                            <span style="color:#555555;margin-right:8px;">${index + 1}</span>
                            <span style="font-family:Arial,sans-serif;background:#1a1a1a;border:1px solid #222222;border-radius:5px;padding:3px 10px;color:#c9941a;">Entrada ${index + 1}</span>
                            ${typeof ticket.price === 'number' ? `<span style="color:#555555;margin-left:8px;">· $${ticket.price.toFixed(2)}</span>` : ''}
                          </td>
                        </tr>
                        `,
    )
    .join('') || '<tr><td style="padding:8px 0;color:#444444;font-size:13px;">Sin boletos detallados</td></tr>'}
                  </table>

                  ${snacks.length ? `
                  <!-- Snacks -->
                  <p style="margin:0 0 10px;color:#444444;font-size:10px;text-transform:uppercase;letter-spacing:2px;">Snacks</p>
                  <table width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;border-collapse:collapse;">
                    ${snacks
    .map(
      (snack: any) => `
                        <tr>
                          <td style="padding:9px 0;border-bottom:1px solid #161616;color:#dddddd;font-size:13px;">${snack.snackName}</td>
                          <td style="padding:9px 0;border-bottom:1px solid #161616;color:#555555;font-size:13px;text-align:center;">× ${snack.quantity}</td>
                          <td style="padding:9px 0;border-bottom:1px solid #161616;color:#c9941a;font-size:13px;text-align:right;font-family:monospace;">$${snack.totalPrice.toFixed(2)}</td>
                        </tr>
                        `,
    )
    .join('')}
                  </table>
                  ` : ''}

                </td>
              </tr>

              <!-- Divider dots -->
              <tr>
                <td style="padding:0 0;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td width="14" style="width:14px;"><div style="width:14px;height:14px;border-radius:50%;background:#0d0d0d;border:1px solid #1a1a1a;margin-left:-7px;"></div></td>
                      <td style="border-top:1px dashed #1e1e1e;"></td>
                      <td width="14" style="width:14px;"><div style="width:14px;height:14px;border-radius:50%;background:#0d0d0d;border:1px solid #1a1a1a;margin-right:-7px;"></div></td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Bottom: client + QR -->
              <tr>
                <td style="padding:20px 24px 24px;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td width="55%" style="vertical-align:top;">
                        <p style="margin:0 0 4px;color:#444444;font-size:10px;text-transform:uppercase;letter-spacing:2px;">Cliente</p>
                        <p style="margin:0 0 16px;color:#aaaaaa;font-size:13px;">${payload.recipient.fullName ?? 'Cliente'}</p>

                        <p style="margin:0 0 4px;color:#444444;font-size:10px;text-transform:uppercase;letter-spacing:2px;">Función</p>
                        <p style="margin:0 0 4px;color:#ffffff;font-size:14px;font-weight:600;">${data.movieTitle ?? 'N/D'}</p>
                        <p style="margin:0;color:#666666;font-size:12px;">${data.branchName ?? 'N/D'} · ${data.startAt ?? 'N/D'}</p>
                      </td>
                       <td width="45%" style="text-align:center;vertical-align:middle;">
                        ${((payload.data.tickets ?? []) as any[]).map((ticket, idx) => `
                          <div style="display:inline-block;margin:6px;text-align:center;">
                            <img src="${ticket.qrDataUrl ?? ''}"
                              alt="Codigo QR de entrada ${idx + 1}"
                              width="120" height="120"
                              style="display:block;margin:0 auto;border:2px solid #c9941a;border-radius:10px;" />
                            <div style="margin-top:6px;color:#aaaaaa;font-size:11px;">Boleto ${idx + 1}${ticket.seatId ? ` · Asiento ${ticket.seatId}` : ''}</div>
                          </div>
                        `).join('')}
                        <p style="margin:8px 0 0;color:#444444;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;">Escanear en puerta</p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

            </table>

            <!-- Footer -->
            <p style="color:#333333;font-size:12px;margin:0;text-align:center;letter-spacing:0.5px;">
              ¿Tienes dudas? Escríbenos. Disfruta la función.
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