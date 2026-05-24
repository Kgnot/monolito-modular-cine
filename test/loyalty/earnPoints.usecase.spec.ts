import { EarnPointsUseCase } from '../../src/modules/loyalty/service/usecases/earnPoints.usecase';
import { Result } from '../../src/shared/utils/Result';

describe('EarnPointsUseCase', () => {
  it('saves points and publishes event when customer exists', async () => {
    const mockCustomerRepo = { findById: jest.fn().mockResolvedValue({ id: 'c1' }) };
    const mockPointRepo = { save: jest.fn().mockResolvedValue(true) };
    const mockEventBus = { publish: jest.fn().mockResolvedValue(true) };

    const usecase = new EarnPointsUseCase(mockCustomerRepo as any, mockPointRepo as any, mockEventBus as any);

    const res = await usecase.execute({ customerId: 'c1', points: 100 });
    expect(res.isSuccess()).toBe(true);
    expect(mockPointRepo.save).toHaveBeenCalled();
    expect(mockEventBus.publish).toHaveBeenCalled();
  });

  it('returns error when customer not found', async () => {
    const mockCustomerRepo = { findById: jest.fn().mockResolvedValue(null) };
    const mockPointRepo = { save: jest.fn() };
    const mockEventBus = { publish: jest.fn() };

    const usecase = new EarnPointsUseCase(mockCustomerRepo as any, mockPointRepo as any, mockEventBus as any);
    const res = await usecase.execute({ customerId: 'nope', points: 10 });
    expect(res.isError()).toBe(true);
  });
});
