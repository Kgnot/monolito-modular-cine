import { RedeemablePoint } from '../entity/redeemablePoint.entity';

export interface RedeemablePointPersistenceDto {
  id: string;
  customerId: string;
  pointsEarned: number;
  pointsAvailable: number;
  earnedAt: Date;
  expiresAt: string;
}

export class RedeemablePointMapper {
  static toDto(entity: RedeemablePoint): RedeemablePointPersistenceDto {
    return {
      id: entity.id,
      customerId: entity.customerId,
      pointsEarned: entity.pointsEarned,
      pointsAvailable: entity.pointsAvailable,
      earnedAt: entity.earnedAt,
      expiresAt: entity.expiresAt,
    };
  }

  static toEntity(dto: Partial<RedeemablePoint>): RedeemablePoint {
    const entity = new RedeemablePoint();
    Object.assign(entity, dto);
    return entity;
  }
}
