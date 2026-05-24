import { RedeemRewardUseCase } from '../../src/modules/loyalty/service/usecases/redeemReward.usecase';

describe('RedeemRewardUseCase', () => {
  it('consumes points and publishes event when enough points', async () => {
    const mockCustomerRepo = { findById: jest.fn().mockResolvedValue({ id: 'c1' }) };
    const mockPointRepo = {
      findByCustomerId: jest.fn().mockResolvedValue([
        { id: 'p1', pointsAvailable: 50, earnedAt: new Date().toISOString(), save: jest.fn() },
        { id: 'p2', pointsAvailable: 60, earnedAt: new Date().toISOString(), save: jest.fn() },
      ]),
      save: jest.fn().mockResolvedValue(true),
    };
    const mockRewardRepo = { findByCode: jest.fn().mockResolvedValue({ id: 1, pointsCost: 80, isActive: true }) };
    const mockEventBus = { publish: jest.fn().mockResolvedValue(true) };
    const mockManager = { getRepository: jest.fn().mockReturnValue({ find: mockPointRepo.findByCustomerId, save: mockPointRepo.save }) };
    const mockUow = { executeTransactional: jest.fn().mockImplementation((city: any, cb: any) => cb(mockManager)) };

    const usecase = new RedeemRewardUseCase(mockCustomerRepo as any, mockPointRepo as any, mockRewardRepo as any, mockEventBus as any, mockUow as any);
    const res = await usecase.execute({ customerId: 'c1', rewardCode: 'R1' });
    expect(res.isSuccess()).toBe(true);
    expect(mockPointRepo.save).toHaveBeenCalled();
    expect(mockEventBus.publish).toHaveBeenCalled();
  });

  it('returns error when insufficient points', async () => {
    const mockCustomerRepo = { findById: jest.fn().mockResolvedValue({ id: 'c1' }) };
    const mockPointRepo = {
      findByCustomerId: jest.fn().mockResolvedValue([
        { id: 'p1', pointsAvailable: 10, earnedAt: new Date().toISOString() },
      ]),
      save: jest.fn(),
    };
    const mockRewardRepo = { findByCode: jest.fn().mockResolvedValue({ id: 1, pointsCost: 80, isActive: true }) };
    const mockEventBus = { publish: jest.fn() };
    const mockManager = { getRepository: jest.fn().mockReturnValue({ find: mockPointRepo.findByCustomerId, save: mockPointRepo.save }) };
    const mockUow = { executeTransactional: jest.fn().mockImplementation((city: any, cb: any) => cb(mockManager)) };

    const usecase = new RedeemRewardUseCase(mockCustomerRepo as any, mockPointRepo as any, mockRewardRepo as any, mockEventBus as any, mockUow as any);
    const res = await usecase.execute({ customerId: 'c1', rewardCode: 'R1' });
    expect(res.isError()).toBe(true);
  });
});
