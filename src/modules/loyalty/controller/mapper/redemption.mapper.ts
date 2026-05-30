import { RedemptionDto } from '../../service/dto/redemption.dto';
import { RedemptionResponse } from '../dto/redemption.response';

export class RedemptionControllerMapper {
  static toResponse(dto: RedemptionDto): RedemptionResponse {
    return {
      id: dto.id,
      customerId: dto.customerId,
      rewardId: dto.rewardId,
      branchId: dto.branchId,
      externalRef: dto.externalRef,
      redeemedAt: dto.redeemedAt,
      details: dto.details.map((d) => ({
        id: d.id,
        redeemablePointsId: d.redeemablePointsId,
        pointsUsed: d.pointsUsed,
      })),
    };
  }
}
