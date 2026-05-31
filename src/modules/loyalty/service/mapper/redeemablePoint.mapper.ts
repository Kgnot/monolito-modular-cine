import { RedeemablePoint } from '../../persistence/entity/redeemablePoint.entity';
import { RedeemablePointDto } from '../dto/redeemablePoint.dto';

export class RedeemablePointServiceMapper {
  static toDto(entity: RedeemablePoint): RedeemablePointDto {
    return {
      id: entity.id,
      customerId: entity.customerId,
      pointsEarned: entity.pointsEarned,
      pointsAvailable: entity.pointsAvailable,
      earnedAt: entity.earnedAt,
      expiresAt: entity.expiresAt,
    };
  }
}
