import { Redemption } from '../../persistence/entity/redemption.entity';
import { RedemptionDto } from '../dto/redemption.dto';

export class RedemptionServiceMapper {
  static toDto(entity: Redemption): RedemptionDto {
    return {
      id: entity.id,
      customerId: entity.customerId,
      rewardId: entity.rewardId,
      branchId: entity.branchId,
      externalRef: entity.externalRef,
      redeemedAt: entity.redeemedAt,
      details: (entity.details ?? []).map((d) => ({
        id: d.id,
        redeemablePointsId: d.redeemablePointsId,
        pointsUsed: d.pointsUsed,
      })),
    };
  }
}
