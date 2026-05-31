import { Injectable } from '@nestjs/common';
import { LoyaltyApi } from '../loyalty.api';
import { CustomerService } from '../../service/customer.service';
import { RedeemablePointService } from '../../service/redeemablePoint.service';
import { RewardService } from '../../service/reward.service';
import { RedemptionService } from '../../service/redemption.service';
import { CustomerDto, CreateCustomerDto } from '../../service/dto/customer.dto';
import { RedeemablePointDto, AddPointsDto } from '../../service/dto/redeemablePoint.dto';
import { RewardDto, CreateRewardDto, UpdateRewardDto } from '../../service/dto/reward.dto';
import { RedemptionDto, RedeemRewardDto } from '../../service/dto/redemption.dto';
import { RedeemRewardUseCase } from '@modules/loyalty/service/usecase/redeemReward.usecase';

@Injectable()
export class LoyaltyApiImpl implements LoyaltyApi {
  constructor(
    private readonly customerService: CustomerService,
    private readonly pointService: RedeemablePointService,
    private readonly rewardService: RewardService,
    private readonly redemptionService: RedemptionService,
    private readonly redeemRewardUseCase: RedeemRewardUseCase,
  ) {}

  // createCustomer(dto: CreateCustomerDto): Promise<CustomerDto> {
  //   return this.customerService.create(dto);
  // }

  findCustomerById(id: string): Promise<CustomerDto> {
    return this.customerService.findById(id);
  }

  findCustomerByUserId(userId: string): Promise<CustomerDto> {
    return this.customerService.findByUserId(userId);
  }

  addPoints(dto: AddPointsDto): Promise<RedeemablePointDto> {
    return this.pointService.addPoints(dto);
  }

  findAvailablePoints(customerId: string): Promise<RedeemablePointDto[]> {
    return this.pointService.findAvailableByCustomerId(customerId);
  }

  findActiveRewards(): Promise<RewardDto[]> {
    return this.rewardService.findAllActive();
  }

  findRewardById(id: number): Promise<RewardDto> {
    return this.rewardService.findById(id);
  }

  createReward(dto: CreateRewardDto): Promise<RewardDto> {
    return this.rewardService.create(dto);
  }

  updateReward(id: number, dto: UpdateRewardDto): Promise<RewardDto> {
    return this.rewardService.update(id, dto);
  }

  redeemReward(dto: RedeemRewardDto): Promise<RedemptionDto> {
    return this.redeemRewardUseCase.execute(dto);  // ← usa el use case
  }

  findRedemptionsByCustomer(customerId: string): Promise<RedemptionDto[]> {
    return this.redemptionService.findByCustomerId(customerId);
  }
}