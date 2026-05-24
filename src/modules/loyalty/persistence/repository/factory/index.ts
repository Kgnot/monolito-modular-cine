import { Injectable } from '@nestjs/common';
import { LOYALTY_REPOSITORY_FACTORY, CUSTOMER_REPOSITORY, REDEEMABLE_POINT_REPOSITORY, REWARD_REPOSITORY } from '../interface';
import { TypeOrmCustomerRepository } from '../impl/TypeOrmCustomerRepository';
import { TypeOrmRedeemablePointRepository } from '../impl/TypeOrmRedeemablePointRepository';
import { TypeOrmRewardRepository } from '../impl/TypeOrmRewardRepository';

@Injectable()
export class LoyaltyRepositoryFactoryImpl {
  constructor(
    private readonly customerRepo: TypeOrmCustomerRepository,
    private readonly pointRepo: TypeOrmRedeemablePointRepository,
    private readonly rewardRepo: TypeOrmRewardRepository,
  ) {}

  getProviders() {
    return [
      {
        provide: CUSTOMER_REPOSITORY,
        useClass: TypeOrmCustomerRepository,
      },
      {
        provide: REDEEMABLE_POINT_REPOSITORY,
        useClass: TypeOrmRedeemablePointRepository,
      },
      {
        provide: REWARD_REPOSITORY,
        useClass: TypeOrmRewardRepository,
      },
      {
        provide: LOYALTY_REPOSITORY_FACTORY,
        useClass: LoyaltyRepositoryFactoryImpl,
      },
    ];
  }
}
