import { Inject } from '@nestjs/common';
import { Result } from '../../../../shared/utils/Result';
import { CUSTOMER_REPOSITORY, REDEEMABLE_POINT_REPOSITORY } from '../../persistence/repository/interface';
import { DomainEvent } from '../../../../shared/domain/domain.event';
import { createPointsEarnedEvent } from '../../domain/events/pointsEarned.event';
import { CustomerNotFoundException } from '../../domain/exceptions';

export interface EarnPointsCommand {
  customerId: string;
  points: number;
  expiresAt?: string;
  origin?: string;
}

export class EarnPointsUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY) private readonly customerRepo: any,
    @Inject(REDEEMABLE_POINT_REPOSITORY) private readonly pointRepo: any,
    @Inject('EVENT_BUS') private readonly eventBus: any,
  ) {}

  async execute(cmd: EarnPointsCommand): Promise<Result<void>> {
    const customer = await this.customerRepo.findById(cmd.customerId);
    if (!customer) return Result.error(new CustomerNotFoundException() as unknown as Error);

    const point = {
      customerId: cmd.customerId,
      pointsEarned: cmd.points,
      pointsAvailable: cmd.points,
      earnedAt: new Date(),
      expiresAt: cmd.expiresAt ?? null,
    };

    await this.pointRepo.save(point);

    const evt: DomainEvent = createPointsEarnedEvent({
      customerId: cmd.customerId,
      points: cmd.points,
      expiresAt: cmd.expiresAt,
      origin: cmd.origin,
    });
    await this.eventBus.publish([evt]);

    return Result.ok(undefined as void);
  }
}
