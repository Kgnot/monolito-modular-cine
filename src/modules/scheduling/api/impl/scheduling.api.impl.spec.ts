import { SchedulingApiImpl } from './scheduling.api.impl';

describe('SchedulingApiImpl', () => {
  it('delegates scheduleShow, holdSeat and confirmSeat to use-cases', async () => {
    const scheduleUseCase = { execute: jest.fn().mockResolvedValue({ id: 'show-1' }) } as any;
    const holdUseCase = { execute: jest.fn().mockResolvedValue({ seatId: 'seat-1' }) } as any;
    const confirmUseCase = { execute: jest.fn().mockResolvedValue({ success: true }) } as any;

    const api = new SchedulingApiImpl(scheduleUseCase, holdUseCase, confirmUseCase);

    const scheduleDto: any = { movieId: 'm', seats: [] };
    const holdDto: any = { showId: 's', seatId: 'seat', customerId: 'c' };
    const confirmDto: any = { showId: 's', seatId: 'seat', customerId: 'c' };

    await expect(api.scheduleShow('bogota', scheduleDto)).resolves.toEqual({ id: 'show-1' });
    await expect(api.holdSeat('bogota', holdDto)).resolves.toEqual({ seatId: 'seat-1' });
    await expect(api.confirmSeat('bogota', confirmDto)).resolves.toEqual({ success: true });

    expect(scheduleUseCase.execute).toHaveBeenCalledWith('bogota', scheduleDto);
    expect(holdUseCase.execute).toHaveBeenCalledWith('bogota', holdDto);
    expect(confirmUseCase.execute).toHaveBeenCalledWith('bogota', confirmDto);
  });
});
