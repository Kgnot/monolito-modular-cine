import { RedeemablePointDto } from '../../service/dto/redeemablePoint.dto';
import { RedeemablePointResponse } from '../dto/redeemablePoint.response';

export class RedeemablePointControllerMapper {
  static toResponse(dto: RedeemablePointDto): RedeemablePointResponse {
    return {
      id: dto.id,
      customerId: dto.customerId,
      pointsEarned: dto.pointsEarned,
      pointsAvailable: dto.pointsAvailable,
      earnedAt: dto.earnedAt,
      expiresAt: dto.expiresAt,
    };
  }
}
