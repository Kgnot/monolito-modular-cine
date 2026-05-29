import type { PointsEarnedNotificationPayload } from '@modules/notification/core/payloads/notification.payload';

export const pointsEarnedSmsTemplate = (
  payload: PointsEarnedNotificationPayload,
): string =>
  [
    'CinePacho: puntos acreditados.',
    `Ganaste: ${payload.data.pointsEarned}.`,
    `Disponibles: ${payload.data.pointsAvailable}.`,
  ].join(' ');
