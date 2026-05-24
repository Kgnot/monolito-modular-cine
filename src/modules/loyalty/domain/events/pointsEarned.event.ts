import { DomainEvent } from '../../../../shared/domain/domain.event';

export interface PointsEarnedPayload {
  customerId: string;
  points: number;
  expiresAt?: string | null;
  origin?: string;
}

export function createPointsEarnedEvent(payload: PointsEarnedPayload): DomainEvent<PointsEarnedPayload> {
  return {
    eventId: `loyalty.points.earned.${Date.now()}`,
    occurredOn: new Date(),
    eventType: 'loyalty.points.earned',
    payload,
    isExternal: false,
  };
}
