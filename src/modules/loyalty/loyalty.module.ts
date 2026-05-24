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

@Module({
    imports: [
        TypeOrmModule.forFeature([Customer, RedeemablePoint, Reward]),
    ],
    controllers: [],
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
    ],
    exports: [
        LoyaltyService,
        LOYALTY_REPOSITORY_FACTORY,
    ],
})
export class LoyaltyModule { }