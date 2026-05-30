import { BadRequestException, Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import {
  RedeemablePoint,
  Redemption,
} from '@modules/loyalty/persistence/entity';
import { RedemptionDetail } from '@modules/loyalty/persistence/entity';
import { type RedemptionRepository, REDEMPTION_REPOSITORY_TOKEN } from '../../persistence/repository/interfaces/redemption.repository';
import { type RewardRepository, REWARD_REPOSITORY_TOKEN } from '../../persistence/repository/interfaces/reward.repository';
import { type RedeemablePointRepository, REDEEMABLE_POINT_REPOSITORY_TOKEN } from '../../persistence/repository/interfaces/redeemablePoint.repository';
import { LoyaltyUnitOfWork, LOYALTY_UNIT_OF_WORK } from '../../utils/unit-of-work';
import { RedeemRewardDto, RedemptionDto } from '../dto/redemption.dto';
import { RedemptionServiceMapper } from '../mapper/redemption.mapper';

@Injectable()
export class RedeemRewardUseCase {
  private readonly logger = new Logger(RedeemRewardUseCase.name);

  constructor(
    @Inject(REDEMPTION_REPOSITORY_TOKEN)
    private readonly redemptionRepo: RedemptionRepository,
    @Inject(REWARD_REPOSITORY_TOKEN)
    private readonly rewardRepo: RewardRepository,
    @Inject(REDEEMABLE_POINT_REPOSITORY_TOKEN)
    private readonly pointRepo: RedeemablePointRepository,
    @Inject(LOYALTY_UNIT_OF_WORK)
    private readonly uow: LoyaltyUnitOfWork,
  ) {}

  async execute(dto: RedeemRewardDto): Promise<RedemptionDto> {
    this.logger.log(`Redeeming reward ${dto.rewardId} for customer ${dto.customerId}`);

    const reward = await this.rewardRepo.findById(dto.rewardId);
    if (!reward) throw new NotFoundException(`Reward ${dto.rewardId} not found`);
    if (!reward.isActive) throw new BadRequestException(`Reward ${dto.rewardId} is not active`);

    const availablePoints = await this.pointRepo.findAvailableByCustomerId(dto.customerId);
    const totalAvailable = availablePoints.reduce((sum, p) => sum + p.pointsAvailable, 0);

    if (totalAvailable < reward.pointsCost) {
      throw new BadRequestException(
        `Insufficient points. Required: ${reward.pointsCost}, available: ${totalAvailable}`,
      );
    }

    return this.uow.execute(async (qr) => {
      const redemption = new Redemption();
      redemption.customerId = dto.customerId;
      redemption.rewardId = dto.rewardId;
      redemption.branchId = dto.branchId;
      redemption.externalRef = dto.externalRef;

      const saved = await qr.manager.save(Redemption, redemption);

      let remaining = reward.pointsCost;
      const details: RedemptionDetail[] = [];

      for (const point of availablePoints) {
        if (remaining <= 0) break;
        const used = Math.min(point.pointsAvailable, remaining);
        point.pointsAvailable -= used;
        remaining -= used;

        await qr.manager.save(RedeemablePoint, point);

        const detail = new RedemptionDetail();
        detail.redemptionId = saved.id;
        detail.redeemablePointsId = point.id;
        detail.pointsUsed = used;
        details.push(await qr.manager.save(RedemptionDetail, detail));
      }

      saved.details = details;
      return RedemptionServiceMapper.toDto(saved);
    });
  }
}