import { Inject } from '@nestjs/common';
import { Result } from '../../../../shared/utils/Result';
import { CUSTOMER_REPOSITORY, REDEEMABLE_POINT_REPOSITORY } from '../../persistence/repository/interface';
import { CustomerNotFoundException } from '../../domain/exceptions';

export class GetCustomerPointsBalanceUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY) private readonly customerRepo: any,
    @Inject(REDEEMABLE_POINT_REPOSITORY) private readonly pointRepo: any,
  ) {}

  async execute(customerId: string): Promise<Result<number>> {
    const customer = await this.customerRepo.findById(customerId);
    if (!customer) return Result.error(new CustomerNotFoundException() as unknown as Error);

    const points = await this.pointRepo.findByCustomerId(customerId);
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    const total = (points || []).reduce((acc: number, p: any) => {
      // Only count non-expired points
      if (p.expiresAt && p.expiresAt < today) return acc;
      return acc + (p.pointsAvailable || 0);
    }, 0);
    return Result.ok(total);
  }
}
