import { Module } from "@nestjs/common";
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer, RedeemablePoint, Reward, Redemption, RedemptionDetail } from './persistence/entity';
import {
    TypeOrmCustomerRepository,
    TypeOrmRedeemablePointRepository,
    TypeOrmRewardRepository,
    TypeOrmRedemptionRepository,
    TypeOrmRedemptionDetailRepository,
} from './persistence/repository/impl';
import { LOYALTY_REPOSITORY_FACTORY, CUSTOMER_REPOSITORY, REDEEMABLE_POINT_REPOSITORY, REWARD_REPOSITORY } from './persistence/repository/interface';
import { LoyaltyRepositoryFactoryImpl } from './persistence/repository/factory';
import { LoyaltyService } from './service/loyalty.service';
import { LoyaltyExceptionFilter } from './domain/filters/loyalty.exception.filter';
import { LoyaltyController } from './controller/loyalty.controller';
import { CustomerController } from './controller/customer.controller';
import { PointsController } from './controller/points.controller';
import { RewardController } from './controller/reward.controller';
import { RedemptionController } from './controller/redemption.controller';
import { EarnPointsUseCase } from './service/usecases/earnPoints.usecase';
import { GetCustomerPointsBalanceUseCase } from './service/usecases/getCustomerPointsBalance.usecase';
import { RedeemRewardUseCase } from './service/usecases/redeemReward.usecase';
import { LoyaltyUnitOfWorkImpl } from './unit-of-work/loyalty.unit-of-work';

@Module({
    imports: [
        TypeOrmModule.forFeature([Customer, RedeemablePoint, Reward, Redemption, RedemptionDetail]),
    ],
    controllers: [LoyaltyController, CustomerController, PointsController, RewardController, RedemptionController],
    providers: [
        TypeOrmCustomerRepository,
        TypeOrmRedeemablePointRepository,
        TypeOrmRewardRepository,
        TypeOrmRedemptionRepository,
        TypeOrmRedemptionDetailRepository,
        {
            provide: LOYALTY_REPOSITORY_FACTORY,
            useClass: LoyaltyRepositoryFactoryImpl,
        },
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
        LoyaltyService,
        LoyaltyExceptionFilter,
        EarnPointsUseCase,
        GetCustomerPointsBalanceUseCase,
        RedeemRewardUseCase,
        LoyaltyUnitOfWorkImpl,
        {
            provide: 'LoyaltyUnitOfWork',
            useClass: LoyaltyUnitOfWorkImpl,
        },
        // Controllers' dependencies (provided by module): usecases already registered above
    ],
    exports: [
        LoyaltyService,
        LOYALTY_REPOSITORY_FACTORY,
    ],
})
export class LoyaltyModule { }