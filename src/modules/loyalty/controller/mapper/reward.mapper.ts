import { RewardDto } from '../../service/dto/reward.dto';
import { RewardResponse } from '../dto/reward.response';

export class RewardControllerMapper {
  static toResponse(dto: RewardDto): RewardResponse {
    return {
      id: dto.id,
      code: dto.code,
      name: dto.name,
      pointsCost: dto.pointsCost,
      isActive: dto.isActive,
    };
  }
}
