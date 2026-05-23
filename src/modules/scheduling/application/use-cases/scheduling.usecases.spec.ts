import { ScheduleShowUseCase } from './scheduleShow.usecase';
import { HoldSeatUseCase } from './holdSeat.usecase';
import { ConfirmSeatUseCase } from './confirmSeat.usecase';

describe('Scheduling use-cases', () => {
  it('ScheduleShowUseCase maps dto and delegates to seat service', async () => {
    const seatService = {
      scheduleShow: jest.fn().mockResolvedValue(undefined),
    } as any;

    const useCase = new ScheduleShowUseCase(seatService);
    const dto: any = {
      movieId: '11111111-1111-4111-8111-111111111111',
      formatId: 1,
      languageId: 1,
      auditoriumId: '22222222-2222-4222-8222-222222222222',
      startTime: '2026-05-23T18:00:00.000Z',
      durationMin: 120,
      basePrice: '15000',
      seats: [{ seatId: '33333333-3333-4333-8333-333333333333' }],
    };

    const result = await useCase.execute('bogota', dto);

    expect(seatService.scheduleShow).toHaveBeenCalledTimes(1);
    const [, domainShow] = seatService.scheduleShow.mock.calls[0];
    expect(domainShow.id).toEqual(expect.any(String));
    expect(domainShow.movieId).toBe(dto.movieId);
    expect(domainShow.seats).toHaveLength(1);
    expect(domainShow.seats[0].seatId).toBe(dto.seats[0].seatId);
    expect(domainShow.seats[0].showId).toBe(domainShow.id);
    expect(result.id).toBe(domainShow.id);
    expect(result.durationMin).toBe(120);
    expect(result.basePrice).toBe('15000');
  });

  it('HoldSeatUseCase delegates and serializes reservedUntil', async () => {
    const reservedUntil = new Date('2026-05-23T19:00:00.000Z');
    const seatService = {
      holdSeat: jest.fn().mockResolvedValue({
        seatId: 'seat-row-id',
        reservedUntil,
      }),
    } as any;

    const useCase = new HoldSeatUseCase(seatService);
    const dto: any = {
      showId: '11111111-1111-4111-8111-111111111111',
      seatId: '22222222-2222-4222-8222-222222222222',
      customerId: '33333333-3333-4333-8333-333333333333',
      holdTtlSeconds: 300,
    };

    const result = await useCase.execute('medellin', dto);

    expect(seatService.holdSeat).toHaveBeenCalledWith(
      'medellin',
      dto.showId,
      dto.seatId,
      dto.customerId,
      dto.holdTtlSeconds,
    );
    expect(result).toEqual({
      seatId: 'seat-row-id',
      showId: dto.showId,
      customerId: dto.customerId,
      reservedUntil: reservedUntil.toISOString(),
    });
  });

  it('ConfirmSeatUseCase delegates and returns success', async () => {
    const seatService = {
      confirmSeat: jest.fn().mockResolvedValue(undefined),
    } as any;

    const useCase = new ConfirmSeatUseCase(seatService);
    const dto: any = {
      showId: '11111111-1111-4111-8111-111111111111',
      seatId: '22222222-2222-4222-8222-222222222222',
      customerId: '33333333-3333-4333-8333-333333333333',
    };

    const result = await useCase.execute('cali', dto);

    expect(seatService.confirmSeat).toHaveBeenCalledWith('cali', dto.showId, dto.seatId, dto.customerId);
    expect(result).toEqual({ success: true });
  });
});
