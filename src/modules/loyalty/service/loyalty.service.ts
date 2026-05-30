import { Inject, Injectable } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import { CUSTOMER_REPOSITORY, REDEEMABLE_POINT_REPOSITORY, REWARD_REPOSITORY } from '@modules/loyalty/persistence/repository/interface';
import { DomainEvent } from '@shared/domain/domain.event';
import { createPointsEarnedEvent } from '@modules/loyalty/domain/events/pointsEarned.event';
import { createRewardRedeemedEvent } from '@modules/loyalty/domain/events/rewardRedeemed.event';
import { CancelRedemptionUseCase } from '@modules/loyalty/service/usecases/cancelRedemption.usecase';

@Injectable()
export class LoyaltyService {
  constructor(
    @Inject(CUSTOMER_REPOSITORY) private readonly customerRepo: any,
    @Inject(REDEEMABLE_POINT_REPOSITORY) private readonly pointRepo: any,
    @Inject(REWARD_REPOSITORY) private readonly rewardRepo: any,
    @Inject('EVENT_BUS') private readonly eventBus: any,
    private readonly cancelRedemptionUseCase: CancelRedemptionUseCase,
  ) {}

  async earnPoints(customerId: string, points: number, expiresAt?: string, origin?: string): Promise<Result<void>> {
    const customer = await this.customerRepo.findById(customerId);
    if (!customer) return Result.error(new Error('Customer not found'));

    const point = {
      customerId,
      pointsEarned: points,
      pointsAvailable: points,
      earnedAt: new Date(),
      expiresAt: expiresAt ?? null,
    };

    await this.pointRepo.save(point);

    const evt: DomainEvent = createPointsEarnedEvent({ customerId, points, expiresAt, origin });
    await this.eventBus.publish([evt]);

    return Result.ok(undefined as void);
  }

  async getCustomerPointsBalance(customerId: string): Promise<Result<number>> {
    const customer = await this.customerRepo.findById(customerId);
    if (!customer) return Result.error(new Error('Customer not found'));

    const points = await this.pointRepo.findByCustomerId(customerId);
    const total = (points || []).reduce((acc: number, p: any) => acc + (p.pointsAvailable || 0), 0);
    return Result.ok(total);
  }

  async redeemReward(customerId: string, rewardCode: string): Promise<Result<void>> {
    const customer = await this.customerRepo.findById(customerId);
    if (!customer) return Result.error(new Error('Customer not found'));

    const reward = await this.rewardRepo.findByCode(rewardCode);
    if (!reward) return Result.error(new Error('Reward not found'));
    if (!reward.isActive) return Result.error(new Error('Reward inactive'));

    const cost = reward.pointsCost;
    const pointsBatches = await this.pointRepo.findByCustomerId(customerId);

    // sort by earnedAt ascending (FIFO)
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

    const evt = createRewardRedeemedEvent({ customerId, rewardCode, pointsConsumed: cost });
    await this.eventBus.publish([evt]);

    return Result.ok(undefined as void);
  }

  async createReward(dto: { code: string; name: string; pointsCost: number; isActive?: boolean }): Promise<any> {
    return this.rewardRepo.save({
      code: dto.code,
      name: dto.name,
      pointsCost: dto.pointsCost,
      isActive: dto.isActive ?? true,
    });
  }

  async getRewardByCode(code: string): Promise<any | null> {
    return this.rewardRepo.findByCode(code);
  }

  async getCustomerById(customerId: string): Promise<any | null> {
    return this.customerRepo.findById(customerId);
  }

  async cancelRedemption(redemptionId: string): Promise<Result<void>> {
    return this.cancelRedemptionUseCase.execute({ redemptionId });
  }
}
