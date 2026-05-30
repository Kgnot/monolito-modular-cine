import { Reward } from '../../persistence/entity/reward.entity';
import { RewardDto } from '../dto/reward.dto';

export class RewardServiceMapper {
  static toDto(entity: Reward): RewardDto {
    return {
      id: entity.id,
      code: entity.code,
      name: entity.name,
      pointsCost: entity.pointsCost,
      isActive: entity.isActive,
    };
  }
}
