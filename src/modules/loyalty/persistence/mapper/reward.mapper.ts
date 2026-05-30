import { Reward } from '../entity/reward.entity';

export interface RewardPersistenceDto {
  id: number;
  code: string;
  name: string;
  pointsCost: number;
  isActive: boolean;
}

export class RewardMapper {
  static toDto(entity: Reward): RewardPersistenceDto {
    return {
      id: entity.id,
      code: entity.code,
      name: entity.name,
      pointsCost: entity.pointsCost,
      isActive: entity.isActive,
    };
  }

  static toEntity(dto: Partial<Reward>): Reward {
    const entity = new Reward();
    Object.assign(entity, dto);
    return entity;
  }
}
