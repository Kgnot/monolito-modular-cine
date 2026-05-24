import { Module } from "@nestjs/common";
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer, RedeemablePoint, Reward } from './persistence/entity';
import {
    TypeOrmCustomerRepository,
    TypeOrmRedeemablePointRepository,
    TypeOrmRewardRepository,
} from './persistence/repository/impl';
import { LOYALTY_REPOSITORY_FACTORY, CUSTOMER_REPOSITORY, REDEEMABLE_POINT_REPOSITORY, REWARD_REPOSITORY } from './persistence/repository/interface';
import { LoyaltyRepositoryFactoryImpl } from './persistence/repository/factory';
import { LoyaltyService } from './service/loyalty.service';
import { LoyaltyExceptionFilter } from './domain/filters/loyalty.exception.filter';
import { LoyaltyController } from './controller/loyalty.controller';
import { EarnPointsUseCase } from './service/usecases/earnPoints.usecase';
import { GetCustomerPointsBalanceUseCase } from './service/usecases/getCustomerPointsBalance.usecase';
import { RedeemRewardUseCase } from './service/usecases/redeemReward.usecase';

@Module({
    imports: [
        TypeOrmModule.forFeature([Customer, RedeemablePoint, Reward]),
    ],
    controllers: [LoyaltyController],
    providers: [
        TypeOrmCustomerRepository,
        TypeOrmRedeemablePointRepository,
        TypeOrmRewardRepository,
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
    ],
    exports: [
        LoyaltyService,
        LOYALTY_REPOSITORY_FACTORY,
    ],
})
export class LoyaltyModule { }