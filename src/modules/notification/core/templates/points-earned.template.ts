import type { PointsEarnedNotificationPayload } from '@modules/notification/core/payloads/notification.payload';

export const pointsEarnedHtmlTemplate = (
  payload: PointsEarnedNotificationPayload,
): string => {
  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Puntos acumulados - CinePacho</title>
</head>
<body style="margin:0;padding:0;background:#fff8e8;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:24px 0;">
    <tr><td align="center">
      <table width="620" cellpadding="0" cellspacing="0" style="background:#1f2937;border-radius:10px;overflow:hidden;">
        <tr>
          <td style="padding:24px 30px;background:#f59e0b;">
            <h1 style="margin:0;color:#111827;font-size:24px;">Ganaste puntos</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 30px;">
            <p style="margin:0 0 16px;color:#e5e7eb;font-size:14px;">${payload.recipient.fullName ?? 'Hola'}, ya sumamos puntos a tu cuenta.</p>
            <p style="margin:0 0 10px;color:#9ca3af;font-size:13px;">Motivo: ${payload.data.reason ?? 'Compra en CinePacho'}</p>
            <p style="margin:0 0 6px;color:#fbbf24;font-size:18px;font-weight:700;">+${payload.data.pointsEarned} puntos</p>
            <p style="margin:0 0 14px;color:#d1d5db;font-size:14px;">Disponibles: ${payload.data.pointsAvailable}</p>
            <p style="margin:0;color:#9ca3af;font-size:12px;">Vencen: ${payload.data.expiresAt ?? 'No informado'}</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>
  `.trim();
};
