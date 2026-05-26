import { Inject } from '@nestjs/common';
import { Result } from '../../../../shared/utils/Result';
import { CUSTOMER_REPOSITORY, REDEEMABLE_POINT_REPOSITORY, REWARD_REPOSITORY } from '../../persistence/repository/interface';
import { createRewardRedeemedEvent } from '../../domain/events/rewardRedeemed.event';
import type { LoyaltyUnitOfWork } from '../../unit-of-work/loyalty.unit-of-work';
import { City } from '../../../../database/region';
import { Reward, RedeemablePoint, Redemption, RedemptionDetail } from '../../persistence/entity';
import { v4 as uuidv4 } from 'uuid';
import {
  CustomerNotFoundException,
  InsufficientPointsException,
  RewardInactiveException,
  RewardNotFoundException,
} from '../../domain/exceptions';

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
    @Inject('LoyaltyUnitOfWork') private readonly uow: LoyaltyUnitOfWork,
  ) {}

  async execute(cmd: RedeemRewardCommand): Promise<Result<void>> {
    const customer = await this.customerRepo.findById(cmd.customerId);
    if (!customer) return Result.error(new CustomerNotFoundException() as unknown as Error);

    const reward = await this.rewardRepo.findByCode(cmd.rewardCode);
    if (!reward) return Result.error(new RewardNotFoundException() as unknown as Error);
    if (!reward.isActive) return Result.error(new RewardInactiveException() as unknown as Error);

    const cost = reward.pointsCost;
    let redemptionId: string = '';

    await this.uow.executeTransactional<void>(City.CENTRAL, async (manager) => {
      // load points batches using transactional manager
      const pointRepo = manager.getRepository(RedeemablePoint);
      const batches = await pointRepo.find({ where: { customerId: cmd.customerId } });
      
      // Filter out expired batches
      const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
      const validBatches = batches.filter((b: any) => !b.expiresAt || b.expiresAt >= today);
      validBatches.sort((a: any, b: any) => new Date(a.earnedAt).getTime() - new Date(b.earnedAt).getTime());

      const consumedBatches: { batchId: string; pointsUsed: number }[] = [];
      let remaining = cost;
      for (const batch of validBatches) {
        if (remaining <= 0) break;
        const available = batch.pointsAvailable || 0;
        if (available <= 0) continue;
        const toConsume = Math.min(available, remaining);
        batch.pointsAvailable = available - toConsume;
        remaining -= toConsume;
        consumedBatches.push({ batchId: batch.id, pointsUsed: toConsume });
        await pointRepo.save(batch);
      }

      if (remaining > 0) {
        throw new InsufficientPointsException();
      }

      // Create and persist Redemption record
      const redemptionRepo = manager.getRepository(Redemption);
      const redemption = new Redemption();
      redemption.id = uuidv4();
      redemption.customerId = cmd.customerId;
      redemption.rewardId = reward.id;
      redemption.branchId = uuidv4(); // TODO: obtain from context/city
      redemption.redeemedAt = new Date();
      await redemptionRepo.save(redemption);
      redemptionId = redemption.id;

      // Create and persist RedemptionDetail records
      const detailRepo = manager.getRepository(RedemptionDetail);
      for (const consumed of consumedBatches) {
        const detail = new RedemptionDetail();
        detail.id = uuidv4();
        detail.redemptionId = redemptionId;
        detail.redeemablePointsId = consumed.batchId;
        detail.pointsUsed = consumed.pointsUsed;
        await detailRepo.save(detail);
      }

      return;
    });

    const evt = createRewardRedeemedEvent({ customerId: cmd.customerId, rewardCode: cmd.rewardCode, pointsConsumed: cost });
    await this.eventBus.publish([evt]);

    return Result.ok(undefined as void);
  }
}
