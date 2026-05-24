import { Inject } from '@nestjs/common';
import { Result } from '../../../../shared/utils/Result';
import { CUSTOMER_REPOSITORY, REDEEMABLE_POINT_REPOSITORY, REWARD_REPOSITORY } from '../../persistence/repository/interface';
import { createRewardRedeemedEvent } from '../../domain/events/rewardRedeemed.event';

export interface RedeemRewardCommand {
  customerId: string;
  rewardCode: string;
}

export class RedeemRewardUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY) private readonly customerRepo: any,
    @Inject(REDEEMABLE_POINT_REPOSITORY) private readonly pointRepo: any,
    @Inject(REWARD_REPOSITORY) private readonly rewardRepo: any,
    @Inject('EVENT_BUS') private readonly eventBus: any,
  ) {}

  async execute(cmd: RedeemRewardCommand): Promise<Result<void>> {
    const customer = await this.customerRepo.findById(cmd.customerId);
    if (!customer) return Result.error(new Error('Customer not found'));

    const reward = await this.rewardRepo.findByCode(cmd.rewardCode);
    if (!reward) return Result.error(new Error('Reward not found'));
    if (!reward.isActive) return Result.error(new Error('Reward inactive'));

    const cost = reward.pointsCost;
    const pointsBatches = await this.pointRepo.findByCustomerId(cmd.customerId);

    pointsBatches.sort((a: any, b: any) => new Date(a.earnedAt).getTime() - new Date(b.earnedAt).getTime());

    let remaining = cost;
    for (const batch of pointsBatches) {
      if (remaining <= 0) break;
      const available = batch.pointsAvailable || 0;
      if (available <= 0) continue;
      const toConsume = Math.min(available, remaining);
      batch.pointsAvailable = available - toConsume;
      remaining -= toConsume;
      await this.pointRepo.save(batch);
    }

    if (remaining > 0) {
      return Result.error(new Error('Insufficient points'));
    }

    const evt = createRewardRedeemedEvent({ customerId: cmd.customerId, rewardCode: cmd.rewardCode, pointsConsumed: cost });
    await this.eventBus.publish([evt]);

    return Result.ok(undefined as void);
  }
}
