import { Redemption } from '../entity/redemption.entity';
import { RedemptionDetail } from '../entity/redemptionDetail.entity';

export interface RedemptionDetailPersistenceDto {
  id: string;
  redemptionId: string;
  redeemablePointsId: string;
  pointsUsed: number;
}

export interface RedemptionPersistenceDto {
  id: string;
  customerId: string;
  rewardId: number;
  branchId: string;
  externalRef?: string;
  redeemedAt: Date;
  details: RedemptionDetailPersistenceDto[];
}

export class RedemptionMapper {
  static toDto(entity: Redemption): RedemptionPersistenceDto {
    return {
      id: entity.id,
      customerId: entity.customerId,
      rewardId: entity.rewardId,
      branchId: entity.branchId,
      externalRef: entity.externalRef,
      redeemedAt: entity.redeemedAt,
      details: (entity.details ?? []).map((d) => ({
        id: d.id,
        redemptionId: d.redemptionId,
        redeemablePointsId: d.redeemablePointsId,
        pointsUsed: d.pointsUsed,
      })),
    };
  }

  static toEntity(dto: Partial<Redemption>): Redemption {
    const entity = new Redemption();
    Object.assign(entity, dto);
    return entity;
  }

  static toDetailEntity(dto: Partial<RedemptionDetail>): RedemptionDetail {
    const entity = new RedemptionDetail();
    Object.assign(entity, dto);
    return entity;
  }
}
