import { Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { Reward } from '../persistence/entity/reward.entity';
import { type RewardRepository, REWARD_REPOSITORY_TOKEN } from '../persistence/repository/interfaces/reward.repository';
import { RewardDto, CreateRewardDto, UpdateRewardDto } from './dto/reward.dto';
import { RewardServiceMapper } from './mapper/reward.mapper';

@Injectable()
export class RewardService {
  private readonly logger = new Logger(RewardService.name);

  constructor(
    @Inject(REWARD_REPOSITORY_TOKEN)
    private readonly rewardRepo: RewardRepository,
  ) {}

  async create(dto: CreateRewardDto): Promise<RewardDto> {
    this.logger.log(`Creating reward: ${dto.code}`);
    const entity = new Reward();
    entity.code = dto.code;
    entity.name = dto.name;
    entity.pointsCost = dto.pointsCost;
    entity.isActive = true;
    const saved = await this.rewardRepo.save(entity);
    return RewardServiceMapper.toDto(saved);
  }

  async findById(id: number): Promise<RewardDto> {
    const entity = await this.rewardRepo.findById(id);
    if (!entity) throw new NotFoundException(`Reward ${id} not found`);
    return RewardServiceMapper.toDto(entity);
  }

  async findAll(): Promise<RewardDto[]> {
    const entities = await this.rewardRepo.findAll();
    return entities.map(RewardServiceMapper.toDto);
  }

  async findAllActive(): Promise<RewardDto[]> {
    const entities = await this.rewardRepo.findAllActive();
    return entities.map(RewardServiceMapper.toDto);
  }

  async update(id: number, dto: UpdateRewardDto): Promise<RewardDto> {
    const entity = await this.rewardRepo.findById(id);
    if (!entity) throw new NotFoundException(`Reward ${id} not found`);
    Object.assign(entity, dto);
    const saved = await this.rewardRepo.save(entity);
    return RewardServiceMapper.toDto(saved);
  }

  async delete(id: number): Promise<void> {
    await this.rewardRepo.delete(id);
  }
}
