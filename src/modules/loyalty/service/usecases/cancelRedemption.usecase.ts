import { Inject } from '@nestjs/common';
import { Result } from '../../../../shared/utils/Result';
import { REDEMPTION_DETAIL_REPOSITORY, REDEMPTION_REPOSITORY, REDEEMABLE_POINT_REPOSITORY } from '../../persistence/repository/interface';
import { City } from '../../../../database/region';
import { Redemption, RedemptionDetail, RedeemablePoint } from '../../persistence/entity';
import { createRewardRedeemedEvent } from '../../domain/events/rewardRedeemed.event';
import type { LoyaltyUnitOfWork } from '../../unit-of-work/loyalty.unit-of-work';

export interface CancelRedemptionCommand {
  redemptionId: string;
}

/**
 * CancelRedemptionUseCase
 * 
 * Reverses a completed redemption by:
 * 1. Loading the redemption and its details
 * 2. Restoring points to the original batches
 * 3. Deleting the redemption record and details
 */
export class CancelRedemptionUseCase {
  constructor(
    @Inject(REDEMPTION_REPOSITORY) private readonly redemptionRepo: any,
    @Inject(REDEMPTION_DETAIL_REPOSITORY) private readonly detailRepo: any,
    @Inject(REDEEMABLE_POINT_REPOSITORY) private readonly pointRepo: any,
    @Inject('EVENT_BUS') private readonly eventBus: any,
    @Inject('LoyaltyUnitOfWork') private readonly uow: LoyaltyUnitOfWork,
  ) {}

  async execute(cmd: CancelRedemptionCommand): Promise<Result<void>> {
    await this.uow.executeTransactional<void>(City.CENTRAL, async (manager) => {
      const redemptionRepo = manager.getRepository(Redemption);
      const detailRepo = manager.getRepository(RedemptionDetail);
      const pointRepo = manager.getRepository(RedeemablePoint);

      // Load redemption
      const redemption = await redemptionRepo.findOne({ where: { id: cmd.redemptionId } });
      if (!redemption) {
        throw new Error('Redemption not found');
      }

      // Load redemption details
      const details = await detailRepo.find({ where: { redemptionId: cmd.redemptionId } });

      // Restore points to the original batches
      for (const detail of details) {
        const batch = await pointRepo.findOne({ where: { id: detail.redeemablePointsId } });
        if (batch) {
          batch.pointsAvailable = (batch.pointsAvailable || 0) + detail.pointsUsed;
          await pointRepo.save(batch);
        }
      }

      // Delete redemption details
      for (const detail of details) {
        await detailRepo.remove(detail);
      }

      // Delete redemption
      await redemptionRepo.remove(redemption);
    });

    return Result.ok(undefined as void);
  }
}
