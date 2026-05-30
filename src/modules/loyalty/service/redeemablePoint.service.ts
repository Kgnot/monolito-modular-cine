import { Inject, Injectable, Logger } from '@nestjs/common';
import { RedeemablePoint } from '@modules/loyalty/persistence/entity';
import { type RedeemablePointRepository, REDEEMABLE_POINT_REPOSITORY_TOKEN } from '../persistence/repository/interfaces/redeemablePoint.repository';
import { AddPointsDto, RedeemablePointDto } from './dto/redeemablePoint.dto';
import { RedeemablePointServiceMapper } from './mapper/redeemablePoint.mapper';

@Injectable()
export class RedeemablePointService {
  private readonly logger = new Logger(RedeemablePointService.name);

  constructor(
    @Inject(REDEEMABLE_POINT_REPOSITORY_TOKEN)
    private readonly pointRepo: RedeemablePointRepository,
  ) {}

  async addPoints(dto: AddPointsDto): Promise<RedeemablePointDto> {
    this.logger.log(`Adding ${dto.pointsEarned} points to customer ${dto.customerId}`);
    const entity = new RedeemablePoint();
    entity.customerId = dto.customerId;
    entity.pointsEarned = dto.pointsEarned;
    entity.pointsAvailable = dto.pointsEarned;
    entity.expiresAt = dto.expiresAt;
    const saved = await this.pointRepo.save(entity);
    return RedeemablePointServiceMapper.toDto(saved);
  }

  async findByCustomerId(customerId: string): Promise<RedeemablePointDto[]> {
    const entities = await this.pointRepo.findByCustomerId(customerId);
    return entities.map(RedeemablePointServiceMapper.toDto);
  }

  async findAvailableByCustomerId(customerId: string): Promise<RedeemablePointDto[]> {
    const entities = await this.pointRepo.findAvailableByCustomerId(customerId);
    return entities.map(RedeemablePointServiceMapper.toDto);
  }
}