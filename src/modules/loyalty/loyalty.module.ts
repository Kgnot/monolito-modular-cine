import { Inject, Module, OnModuleInit } from '@nestjs/common';
import { DatabaseModule } from '@database/database.module';
import { Customer, RedeemablePoint, Redemption, RedemptionDetail, Reward } from '@modules/loyalty/persistence/entity';
import { TypeOrmCustomerRepository, TypeOrmRedeemablePointRepository, TypeOrmRedemptionDetailRepository, TypeOrmRedemptionRepository, TypeOrmRewardRepository } from '@modules/loyalty/persistence/repository/impl';
import { CUSTOMER_REPOSITORY, LOYALTY_REPOSITORY_FACTORY, REDEEMABLE_POINT_REPOSITORY, REDEMPTION_DETAIL_REPOSITORY, REDEMPTION_REPOSITORY, REWARD_REPOSITORY } from '@modules/loyalty/persistence/repository/interface';
import { LoyaltyRepositoryFactoryImpl } from '@modules/loyalty/persistence/repository/factory';
import { LoyaltyApiImpl, LOYALTY_API_TOKEN } from '@modules/loyalty/api';
import { LoyaltyController } from '@modules/loyalty/controller/loyalty.controller';
import { LoyaltyDebugController } from '@modules/loyalty/controller/loyalty-debug.controller';
import { CustomerController } from '@modules/loyalty/controller/customer.controller';
import { PointsController } from '@modules/loyalty/controller/points.controller';
import { RewardController } from '@modules/loyalty/controller/reward.controller';
import { RedemptionController } from '@modules/loyalty/controller/redemption.controller';
import { LoyaltyExceptionFilter } from '@modules/loyalty/domain/filters/loyalty.exception.filter';
import { PointsEarnedSubscriber, RewardRedeemedSubscriber } from '@modules/loyalty/domain/subscribers';
import { LoyaltyService, CancelRedemptionUseCase, EarnPointsUseCase, GetCustomerPointsBalanceUseCase, RedeemRewardUseCase } from '@modules/loyalty/service';
import { LoyaltyUnitOfWorkImpl } from '@modules/loyalty/unit-of-work/loyalty.unit-of-work';
import { SharedKernelModule } from '@shared/infrastructure/shared-kernel.module';

@Module({
    imports: [DatabaseModule.forFeature([Customer, RedeemablePoint, Reward, Redemption, RedemptionDetail]), SharedKernelModule.register('inmemory')],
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
        { provide: 'LoyaltyUnitOfWork', useClass: LoyaltyUnitOfWorkImpl },
        PointsEarnedSubscriber,
        RewardRedeemedSubscriber,
        {
            provide: LOYALTY_API_TOKEN,
            useClass: LoyaltyApiImpl,
        },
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