import { SeatAllocationService } from './SeatAllocationService';

describe('SeatAllocationService', () => {
  const createQr = () => ({
    startTransaction: jest.fn(),
    commitTransaction: jest.fn(),
    rollbackTransaction: jest.fn(),
    release: jest.fn(),
    manager: {},
  });

  const buildService = () => {
    const queryRunner = createQr();
    const geoDatasource = {
      createQueryRunner: jest.fn().mockResolvedValue(queryRunner),
      getRepository: jest.fn(),
    } as any;

    const showRepository = {
      findConflictingShows: jest.fn(),
      findById: jest.fn(),
      save: jest.fn(),
    } as any;

    const showSeatStatusRepository = {
      findByCode: jest.fn(),
    } as any;

    const service = new SeatAllocationService(showRepository, showSeatStatusRepository, geoDatasource);
    return { service, showRepository, showSeatStatusRepository, geoDatasource, queryRunner };
  };

  it('schedules a show assigning AVAILABLE seats', async () => {
    const { service, showRepository, showSeatStatusRepository } = buildService();
    const show: any = {
      id: 'show-1',
      movieId: 'movie-1',
      formatId: 1,
      languageId: 1,
      auditoriumId: 'aud-1',
      startTime: new Date('2026-05-22T10:00:00.000Z'),
      durationMin: 120,
      basePrice: '10000',
      seats: [{ id: 'seat-row-1', showId: '', seatId: 'seat-1', statusId: 99 }],
      validateSchedule: jest.fn(),
    };

    showRepository.findConflictingShows.mockResolvedValue([]);
    showSeatStatusRepository.findByCode.mockResolvedValue({ id: 1, code: 'AVAILABLE' });

    await service.scheduleShow('bogota', show);

    expect(show.validateSchedule).toHaveBeenCalled();
    expect(showRepository.findConflictingShows).toHaveBeenCalledWith('aud-1', show.startTime, 120, 'bogota');
    expect(showSeatStatusRepository.findByCode).toHaveBeenCalledWith('AVAILABLE', 'bogota');
    expect(show.seats[0].statusId).toBe(1);
    expect(show.seats[0].showId).toBe('show-1');
    expect(showRepository.save).toHaveBeenCalledWith(show, 'bogota');
  });

  it('fails scheduling when there are conflicting shows', async () => {
    const { service, showRepository, showSeatStatusRepository } = buildService();
    const show: any = {
      id: 'show-1',
      auditoriumId: 'aud-1',
      startTime: new Date('2026-05-22T10:00:00.000Z'),
      durationMin: 120,
      seats: [],
      validateSchedule: jest.fn(),
    };

    showRepository.findConflictingShows.mockResolvedValue([{ id: 'other-show' }]);

    await expect(service.scheduleShow('bogota', show)).rejects.toThrow('Conflicting shows in auditorium');

    expect(show.validateSchedule).toHaveBeenCalled();
    expect(showSeatStatusRepository.findByCode).not.toHaveBeenCalled();
    expect(showRepository.save).not.toHaveBeenCalled();
  });

  it('fails scheduling when AVAILABLE status does not exist', async () => {
    const { service, showRepository, showSeatStatusRepository } = buildService();
    const show: any = {
      id: 'show-1',
      auditoriumId: 'aud-1',
      startTime: new Date('2026-05-22T10:00:00.000Z'),
      durationMin: 120,
      seats: [{ id: 'seat-row-1', showId: '', seatId: 'seat-1', statusId: 99 }],
      validateSchedule: jest.fn(),
    };

    showRepository.findConflictingShows.mockResolvedValue([]);
    showSeatStatusRepository.findByCode.mockResolvedValue(null);

    await expect(service.scheduleShow('bogota', show)).rejects.toThrow('AVAILABLE seat status not found');

    expect(showRepository.save).not.toHaveBeenCalled();
  });

  it('holds a seat using transaction and reservedUntil', async () => {
    const { service, showRepository, showSeatStatusRepository, queryRunner } = buildService();
    const showBefore: any = {
      id: 'show-1',
      seats: [
        { id: 'seat-row-1', showId: 'show-1', seatId: 'seat-1', statusId: 1, reservedUntil: null, customerId: null },
      ],
    };

    const showLocked: any = {
      id: 'show-1',
      seats: [
        { id: 'seat-row-1', showId: 'show-1', seatId: 'seat-1', statusId: 1, reservedUntil: null, customerId: null },
      ],
    };

    showRepository.findById
      .mockResolvedValueOnce(showBefore)
      .mockResolvedValueOnce(showLocked);
    showSeatStatusRepository.findByCode.mockResolvedValue({ id: 2, code: 'HELD' });

    const result = await service.holdSeat('bogota', 'show-1', 'seat-1', 'customer-1', 300);

    expect(queryRunner.startTransaction).toHaveBeenCalled();
    expect(showRepository.findById).toHaveBeenNthCalledWith(1, 'show-1', 'bogota');
    expect(showRepository.findById).toHaveBeenNthCalledWith(2, 'show-1', 'bogota', queryRunner);
    expect(showSeatStatusRepository.findByCode).toHaveBeenCalledWith('HELD', 'bogota');
    expect(showLocked.seats[0].statusId).toBe(2);
    expect(showLocked.seats[0].customerId).toBe('customer-1');
    expect(showLocked.seats[0].reservedUntil).toBeInstanceOf(Date);
    expect(showRepository.save).toHaveBeenCalledWith(showLocked, 'bogota', queryRunner);
    expect(queryRunner.commitTransaction).toHaveBeenCalled();
    expect(result.seatId).toBe('seat-row-1');
    expect(result.reservedUntil).toBeInstanceOf(Date);
  });

  it('fails holding when seat is already taken and does not start transaction', async () => {
    const { service, showRepository, queryRunner } = buildService();
    const show: any = {
      id: 'show-1',
      seats: [
        { id: 'seat-row-1', showId: 'show-1', seatId: 'seat-1', statusId: 2, reservedUntil: null, customerId: null },
      ],
    };

    showRepository.findById.mockResolvedValueOnce(show);

    await expect(service.holdSeat('bogota', 'show-1', 'seat-1', 'customer-1', 300)).rejects.toThrow('Seat is not available');

    expect(queryRunner.startTransaction).not.toHaveBeenCalled();
    expect(showRepository.save).not.toHaveBeenCalled();
  });

  it('rolls back hold operation if locked seat is no longer available', async () => {
    const { service, showRepository, showSeatStatusRepository, queryRunner } = buildService();
    const showBefore: any = {
      id: 'show-1',
      seats: [
        { id: 'seat-row-1', showId: 'show-1', seatId: 'seat-1', statusId: 1, reservedUntil: null, customerId: null },
      ],
    };

    const showLocked: any = {
      id: 'show-1',
      seats: [
        { id: 'seat-row-1', showId: 'show-1', seatId: 'seat-1', statusId: 4, reservedUntil: null, customerId: null },
      ],
    };

    showRepository.findById
      .mockResolvedValueOnce(showBefore)
      .mockResolvedValueOnce(showLocked);
    showSeatStatusRepository.findByCode.mockResolvedValue({ id: 2, code: 'HELD' });

    await expect(service.holdSeat('bogota', 'show-1', 'seat-1', 'customer-1', 300)).rejects.toThrow('Seat is not available');

    expect(queryRunner.startTransaction).toHaveBeenCalled();
    expect(queryRunner.rollbackTransaction).toHaveBeenCalled();
    expect(showRepository.save).not.toHaveBeenCalled();
  });

  it('confirms a seat using SOLD status', async () => {
    const { service, showRepository, showSeatStatusRepository, queryRunner } = buildService();
    const show: any = {
      id: 'show-1',
      seats: [
        { id: 'seat-row-1', showId: 'show-1', seatId: 'seat-1', statusId: 2, reservedUntil: new Date(), customerId: 'customer-1' },
      ],
    };

    showRepository.findById.mockResolvedValueOnce(show);
    showSeatStatusRepository.findByCode.mockResolvedValue({ id: 4, code: 'SOLD' });

    await service.confirmSeat('bogota', 'show-1', 'seat-1', 'customer-1');

    expect(queryRunner.startTransaction).toHaveBeenCalled();
    expect(showRepository.findById).toHaveBeenCalledWith('show-1', 'bogota', queryRunner);
    expect(showSeatStatusRepository.findByCode).toHaveBeenCalledWith('SOLD', 'bogota');
    expect(show.seats[0].statusId).toBe(4);
    expect(show.seats[0].reservedUntil).toBeNull();
    expect(showRepository.save).toHaveBeenCalledWith(show, 'bogota', queryRunner);
    expect(queryRunner.commitTransaction).toHaveBeenCalled();
  });

  it('fails confirmation when seat belongs to another customer and rolls back', async () => {
    const { service, showRepository, showSeatStatusRepository, queryRunner } = buildService();
    const show: any = {
      id: 'show-1',
      seats: [
        { id: 'seat-row-1', showId: 'show-1', seatId: 'seat-1', statusId: 2, reservedUntil: new Date(), customerId: 'other-customer' },
      ],
    };

    showRepository.findById.mockResolvedValueOnce(show);

    await expect(service.confirmSeat('bogota', 'show-1', 'seat-1', 'customer-1')).rejects.toThrow('Seat does not belong to this customer');

    expect(showSeatStatusRepository.findByCode).not.toHaveBeenCalled();
    expect(queryRunner.rollbackTransaction).toHaveBeenCalled();
    expect(showRepository.save).not.toHaveBeenCalled();
  });

  it('fails confirmation when SOLD status does not exist and rolls back', async () => {
    const { service, showRepository, showSeatStatusRepository, queryRunner } = buildService();
    const show: any = {
      id: 'show-1',
      seats: [
        { id: 'seat-row-1', showId: 'show-1', seatId: 'seat-1', statusId: 2, reservedUntil: new Date(), customerId: 'customer-1' },
      ],
    };

    showRepository.findById.mockResolvedValueOnce(show);
    showSeatStatusRepository.findByCode.mockResolvedValue(null);

    await expect(service.confirmSeat('bogota', 'show-1', 'seat-1', 'customer-1')).rejects.toThrow('SOLD seat status not found');

    expect(queryRunner.rollbackTransaction).toHaveBeenCalled();
    expect(showRepository.save).not.toHaveBeenCalled();
  });
});
