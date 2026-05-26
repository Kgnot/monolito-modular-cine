import { Module, OnModuleInit, Inject } from "@nestjs/common";
import { Customer, RedeemablePoint, Reward, Redemption, RedemptionDetail } from './persistence/entity';
import {
    TypeOrmCustomerRepository,
    TypeOrmRedeemablePointRepository,
    TypeOrmRewardRepository,
    TypeOrmRedemptionRepository,
    TypeOrmRedemptionDetailRepository,
} from './persistence/repository/impl';
import { LOYALTY_REPOSITORY_FACTORY, CUSTOMER_REPOSITORY, REDEEMABLE_POINT_REPOSITORY, REWARD_REPOSITORY, REDEMPTION_REPOSITORY, REDEMPTION_DETAIL_REPOSITORY } from './persistence/repository/interface';
import { LoyaltyRepositoryFactoryImpl } from './persistence/repository/factory';
import { LoyaltyService } from './service/loyalty.service';
import { LoyaltyExceptionFilter } from './domain/filters/loyalty.exception.filter';
import { LoyaltyController } from './controller/loyalty.controller';
import { LoyaltyDebugController } from './controller/loyalty-debug.controller';
import { CustomerController } from './controller/customer.controller';
import { PointsController } from './controller/points.controller';
import { RewardController } from './controller/reward.controller';
import { RedemptionController } from './controller/redemption.controller';
import { EarnPointsUseCase } from './service/usecases/earnPoints.usecase';
import { GetCustomerPointsBalanceUseCase } from './service/usecases/getCustomerPointsBalance.usecase';
import { RedeemRewardUseCase } from './service/usecases/redeemReward.usecase';
import { CancelRedemptionUseCase } from './service/usecases/cancelRedemption.usecase';
import { LoyaltyUnitOfWorkImpl } from './unit-of-work/loyalty.unit-of-work';
import { PointsEarnedSubscriber, RewardRedeemedSubscriber } from './domain/subscribers';
import { SharedKernelModule } from '../../shared/infrastructure/shared-kernel.module';
import { DatabaseModule } from '../../database/database.module';

@Module({
    imports: [
          DatabaseModule.forFeature([Customer, RedeemablePoint, Reward, Redemption, RedemptionDetail]),
        SharedKernelModule.register('inmemory'),
    ],
    controllers: [LoyaltyController, LoyaltyDebugController, CustomerController, PointsController, RewardController, RedemptionController],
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
        {
            provide: REDEMPTION_REPOSITORY,
            useClass: TypeOrmRedemptionRepository,
        },
        {
            provide: REDEMPTION_DETAIL_REPOSITORY,
            useClass: TypeOrmRedemptionDetailRepository,
        },
        LoyaltyService,
        LoyaltyExceptionFilter,
        EarnPointsUseCase,
        GetCustomerPointsBalanceUseCase,
        RedeemRewardUseCase,
        CancelRedemptionUseCase,
        LoyaltyUnitOfWorkImpl,
        {
            provide: 'LoyaltyUnitOfWork',
            useClass: LoyaltyUnitOfWorkImpl,
        },
        PointsEarnedSubscriber,
        RewardRedeemedSubscriber,
    ],
    exports: [
        LoyaltyService,
        LOYALTY_REPOSITORY_FACTORY,
    ],
})
export class LoyaltyModule implements OnModuleInit {
    constructor(
        @Inject('EVENT_BUS') private readonly eventBus: any,
        private readonly pointsEarnedSubscriber: PointsEarnedSubscriber,
        private readonly rewardRedeemedSubscriber: RewardRedeemedSubscriber,
    ) {}

    async onModuleInit(): Promise<void> {
        // Subscribe to domain events
        await this.eventBus.subscribe(this.pointsEarnedSubscriber, 'loyalty.points.earned');
        await this.eventBus.subscribe(this.rewardRedeemedSubscriber, 'loyalty.reward.redeemed');
    }
}