import { DomainEvent } from '../../../../shared/domain/domain.event';

export interface RewardRedeemedPayload {
  customerId: string;
  rewardCode: string;
  pointsConsumed: number;
  redemptionId?: string;
}

export function createRewardRedeemedEvent(payload: RewardRedeemedPayload): DomainEvent<RewardRedeemedPayload> {
  return {
    eventId: `loyalty.reward.redeemed.${Date.now()}`,
    occurredOn: new Date(),
    eventType: 'loyalty.reward.redeemed',
    payload,
    isExternal: false,
  };
}
