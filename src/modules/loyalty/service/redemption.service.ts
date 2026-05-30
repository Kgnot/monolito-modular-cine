import { Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { type RedemptionRepository, REDEMPTION_REPOSITORY_TOKEN } from '../persistence/repository/interfaces/redemption.repository';
import { RedemptionDto } from './dto/redemption.dto';
import { RedemptionServiceMapper } from './mapper/redemption.mapper';

@Injectable()
export class RedemptionService {
  private readonly logger = new Logger(RedemptionService.name);

  constructor(
    @Inject(REDEMPTION_REPOSITORY_TOKEN)
    private readonly redemptionRepo: RedemptionRepository,
  ) {}

  async findByCustomerId(customerId: string): Promise<RedemptionDto[]> {
    const entities = await this.redemptionRepo.findByCustomerId(customerId);
    return entities.map(RedemptionServiceMapper.toDto);
  }

  async findById(id: string): Promise<RedemptionDto> {
    const entity = await this.redemptionRepo.findById(id);
    if (!entity) throw new NotFoundException(`Redemption ${id} not found`);
    return RedemptionServiceMapper.toDto(entity);
  }

  async findAll(): Promise<RedemptionDto[]> {
    const entities = await this.redemptionRepo.findAll();
    return entities.map(RedemptionServiceMapper.toDto);
  }
}