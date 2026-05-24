import { GetCustomerPointsBalanceUseCase } from '../../src/modules/loyalty/service/usecases/getCustomerPointsBalance.usecase';

describe('GetCustomerPointsBalanceUseCase', () => {
  it('returns total available points', async () => {
    const mockCustomerRepo = { findById: jest.fn().mockResolvedValue({ id: 'c1' }) };
    const mockPointRepo = { findByCustomerId: jest.fn().mockResolvedValue([
      { pointsAvailable: 10 },
      { pointsAvailable: 20 },
    ]) };

    const usecase = new GetCustomerPointsBalanceUseCase(mockCustomerRepo as any, mockPointRepo as any);
    const res = await usecase.execute('c1');
    expect(res.isSuccess()).toBe(true);
    expect(res.getValue()).toBe(30);
  });

  it('returns error if customer missing', async () => {
    const mockCustomerRepo = { findById: jest.fn().mockResolvedValue(null) };
    const mockPointRepo = { findByCustomerId: jest.fn() };
    const usecase = new GetCustomerPointsBalanceUseCase(mockCustomerRepo as any, mockPointRepo as any);
    const res = await usecase.execute('nope');
    expect(res.isError()).toBe(true);
  });
});
