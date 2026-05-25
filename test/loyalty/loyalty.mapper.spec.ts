import { LoyaltyMapper } from '../../src/modules/loyalty/service/loyalty.mapper';
import { Customer, RedeemablePoint, Reward, Redemption, RedemptionDetail } from '../../src/modules/loyalty/persistence/entity';

describe('LoyaltyMapper', () => {
  describe('toCustomerDto', () => {
    it('should map Customer entity to CustomerResponseDto', () => {
      const customer = new Customer();
      customer.id = 'c-123';
      customer.userId = 'u-456';
      customer.isActive = true;
      customer.createdAt = new Date('2026-05-24');

      const dto = LoyaltyMapper.toCustomerDto(customer);

      expect(dto.id).toBe('c-123');
      expect(dto.userId).toBe('u-456');
      expect(dto.isActive).toBe(true);
      expect(dto.createdAt).toBeDefined();
    });
  });

  describe('toRedeemablePointDto', () => {
    it('should map RedeemablePoint entity to RedeemablePointResponseDto', () => {
      const point = new RedeemablePoint();
      point.id = 'p-123';
      point.customerId = 'c-456';
      point.pointsEarned = 100;
      point.pointsAvailable = 80;
      point.earnedAt = new Date('2026-05-24');
      point.expiresAt = '2026-08-24';

      const dto = LoyaltyMapper.toRedeemablePointDto(point);

      expect(dto.id).toBe('p-123');
      expect(dto.customerId).toBe('c-456');
      expect(dto.pointsEarned).toBe(100);
      expect(dto.pointsAvailable).toBe(80);
      expect(dto.earnedAt).toBeDefined();
      expect(dto.expiresAt).toBe('2026-08-24');
    });
  });

  describe('toRewardDto', () => {
    it('should map Reward entity to RewardResponseDto', () => {
      const reward = new Reward();
      reward.id = 1;
      reward.code = 'MOVIE_TICKET';
      reward.name = 'Free Movie Ticket';
      reward.pointsCost = 100;
      reward.isActive = true;

      const dto = LoyaltyMapper.toRewardDto(reward);

      expect(dto.id).toBe(1);
      expect(dto.code).toBe('MOVIE_TICKET');
      expect(dto.name).toBe('Free Movie Ticket');
      expect(dto.pointsCost).toBe(100);
      expect(dto.isActive).toBe(true);
    });
  });

  describe('toRedemptionDetailDto', () => {
    it('should map RedemptionDetail entity to RedemptionDetailResponseDto', () => {
      const detail = new RedemptionDetail();
      detail.id = 'd-123';
      detail.redemptionId = 'r-456';
      detail.redeemablePointsId = 'p-789';
      detail.pointsUsed = 50;

      const dto = LoyaltyMapper.toRedemptionDetailDto(detail);

      expect(dto.id).toBe('d-123');
      expect(dto.redemptionId).toBe('r-456');
      expect(dto.redeemablePointsId).toBe('p-789');
      expect(dto.pointsUsed).toBe(50);
    });
  });

  describe('toRedemptionDto', () => {
    it('should map Redemption entity to RedemptionResponseDto without details', () => {
      const redemption = new Redemption();
      redemption.id = 'r-123';
      redemption.customerId = 'c-456';
      redemption.rewardId = 1;
      redemption.branchId = 'b-789';
      redemption.externalRef = 'ext-ref-001';
      redemption.redeemedAt = new Date('2026-05-24T10:30:00Z');

      const dto = LoyaltyMapper.toRedemptionDto(redemption);

      expect(dto.id).toBe('r-123');
      expect(dto.customerId).toBe('c-456');
      expect(dto.rewardId).toBe(1);
      expect(dto.branchId).toBe('b-789');
      expect(dto.externalRef).toBe('ext-ref-001');
      expect(dto.redeemedAt).toBeDefined();
      expect(dto.details).toBeUndefined();
    });

    it('should map Redemption entity with details', () => {
      const detail = new RedemptionDetail();
      detail.id = 'd-123';
      detail.redemptionId = 'r-456';
      detail.redeemablePointsId = 'p-789';
      detail.pointsUsed = 50;

      const redemption = new Redemption();
      redemption.id = 'r-456';
      redemption.customerId = 'c-789';
      redemption.rewardId = 1;
      redemption.branchId = 'b-999';
      redemption.redeemedAt = new Date('2026-05-24T10:30:00Z');
      redemption.details = [detail];

      const dto = LoyaltyMapper.toRedemptionDto(redemption);

      expect(dto.details).toBeDefined();
      expect(dto.details).toHaveLength(1);
      expect(dto.details![0].id).toBe('d-123');
    });
  });

  describe('toRewardDtos (array mapping)', () => {
    it('should map array of Rewards to array of RewardResponseDtos', () => {
      const reward1 = new Reward();
      reward1.id = 1;
      reward1.code = 'REWARD_1';
      reward1.name = 'Reward 1';
      reward1.pointsCost = 50;
      reward1.isActive = true;

      const reward2 = new Reward();
      reward2.id = 2;
      reward2.code = 'REWARD_2';
      reward2.name = 'Reward 2';
      reward2.pointsCost = 100;
      reward2.isActive = false;

      const dtos = LoyaltyMapper.toRewardDtos([reward1, reward2]);

      expect(dtos).toHaveLength(2);
      expect(dtos[0].code).toBe('REWARD_1');
      expect(dtos[1].code).toBe('REWARD_2');
    });
  });
});
