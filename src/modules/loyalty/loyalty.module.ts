import { Module } from "@nestjs/common";
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer, RedeemablePoint, Reward } from './persistence/entity';
import {
    TypeOrmCustomerRepository,
    TypeOrmRedeemablePointRepository,
    TypeOrmRewardRepository,
} from './persistence/repository/impl';
import { LOYALTY_REPOSITORY_FACTORY } from './persistence/repository/interface';
import { LoyaltyRepositoryFactoryImpl } from './persistence/repository/factory';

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
    ],
    exports: [],
})
export class LoyaltyModule { }