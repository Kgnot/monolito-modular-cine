import { Module } from '@nestjs/common';
import { Customer } from '@modules/loyalty/persistence/entity';
import { RedeemablePoint } from '@modules/loyalty/persistence/entity';
import { Reward } from './persistence/entity/reward.entity';
import { Redemption } from '@modules/loyalty/persistence/entity';
import { RedemptionDetail } from '@modules/loyalty/persistence/entity';
import { CUSTOMER_REPOSITORY_TOKEN } from './persistence/repository/interfaces/customer.repository';
import { REDEEMABLE_POINT_REPOSITORY_TOKEN } from './persistence/repository/interfaces/redeemablePoint.repository';
import { REWARD_REPOSITORY_TOKEN } from './persistence/repository/interfaces/reward.repository';
import { REDEMPTION_REPOSITORY_TOKEN } from './persistence/repository/interfaces/redemption.repository';
import { CustomerRepositoryImpl } from './persistence/repository/impl/customer.repository.impl';
import { RedeemablePointRepositoryImpl } from './persistence/repository/impl/redeemablePoint.repository.impl';
import { RewardRepositoryImpl } from './persistence/repository/impl/reward.repository.impl';
import { RedemptionRepositoryImpl } from './persistence/repository/impl/redemption.repository.impl';
import { LoyaltyUnitOfWork, LOYALTY_UNIT_OF_WORK } from './utils/unit-of-work';
import { CustomerService } from './service/customer.service';
import { RedeemablePointService } from './service/redeemablePoint.service';
import { RewardService } from './service/reward.service';
import { RedemptionService } from './service/redemption.service';
import { CustomerController } from './controller/customer.controller';
import { RedeemablePointController } from './controller/redeemablePoint.controller';
import { RewardController } from './controller/reward.controller';
import { RedemptionController } from './controller/redemption.controller';
import { LOYALTY_API_TOKEN } from './api/loyalty.api';
import { LoyaltyApiImpl } from './api/impl/loyalty.api.impl';
import { RedeemRewardUseCase } from '@modules/loyalty/service/usecase/redeemReward.usecase';
import { DatabaseModule } from '@database/database.module';
import { InvoiceCreatedSubscriber } from '@modules/loyalty/service/subscribers/invoice-created.subscriber';
import { CoreModule } from '@shared/infrastructure/core.module';

@Module({
  imports: [
    DatabaseModule.forFeature([
      Customer,
      RedeemablePoint,
      Reward,
      Redemption,
      RedemptionDetail,
    ]),
    CoreModule
  ],
  controllers: [
    CustomerController,
    RedeemablePointController,
    RewardController,
    RedemptionController,
  ],
  providers: [
    // Repositories
    { provide: CUSTOMER_REPOSITORY_TOKEN, useClass: CustomerRepositoryImpl },
    {
      provide: REDEEMABLE_POINT_REPOSITORY_TOKEN,
      useClass: RedeemablePointRepositoryImpl,
    },
    { provide: REWARD_REPOSITORY_TOKEN, useClass: RewardRepositoryImpl },
    {
      provide: REDEMPTION_REPOSITORY_TOKEN,
      useClass: RedemptionRepositoryImpl,
    },

    // Unit of work
    { provide: LOYALTY_UNIT_OF_WORK, useClass: LoyaltyUnitOfWork },

    // Services
    CustomerService,
    RedeemablePointService,
    RewardService,
    RedemptionService,
    //use case:
    RedeemRewardUseCase,

    // API
    { provide: LOYALTY_API_TOKEN, useClass: LoyaltyApiImpl },
    InvoiceCreatedSubscriber,
  ],
  exports: [LOYALTY_API_TOKEN],
})
export class LoyaltyModule {}
