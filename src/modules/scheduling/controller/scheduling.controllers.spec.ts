import { SchedulingController } from './scheduling.controller';
import { MovieController } from './movie.controller';
import { FormatController } from './format.controller';
import { LanguageController } from './language.controller';
import { ShowSeatStatusController } from './showSeatStatus.controller';

describe('Scheduling controllers', () => {
  it('SchedulingController delegates all endpoints to api', async () => {
    const api = {
      scheduleShow: jest.fn().mockResolvedValue({ id: 'show-1' }),
      holdSeat: jest.fn().mockResolvedValue({ seatId: 'seat-1' }),
      confirmSeat: jest.fn().mockResolvedValue({ success: true }),
    } as any;

    const controller = new SchedulingController(api);
    const scheduleDto: any = { movieId: 'm', seats: [] };
    const holdDto: any = { showId: 's', seatId: 'seat', customerId: 'c' };
    const confirmDto: any = { showId: 's', seatId: 'seat', customerId: 'c' };

    await expect(controller.scheduleShow('bogota', scheduleDto)).resolves.toEqual({ id: 'show-1' });
    await expect(controller.holdSeat('bogota', holdDto)).resolves.toEqual({ seatId: 'seat-1' });
    await expect(controller.confirmSeat('bogota', confirmDto)).resolves.toEqual({ success: true });

    expect(api.scheduleShow).toHaveBeenCalledWith('bogota', scheduleDto);
    expect(api.holdSeat).toHaveBeenCalledWith('bogota', holdDto);
    expect(api.confirmSeat).toHaveBeenCalledWith('bogota', confirmDto);
  });

  it('MovieController delegates CRUD operations', async () => {
    const service = {
      findById: jest.fn().mockResolvedValue({ id: 'm-1' }),
      findAll: jest.fn().mockResolvedValue([{ id: 'm-1' }]),
      create: jest.fn().mockResolvedValue({ id: 'm-1' }),
      update: jest.fn().mockResolvedValue({ id: 'm-1' }),
      delete: jest.fn().mockResolvedValue(undefined),
    } as any;

    const controller = new MovieController(service);

    await expect(controller.getById('bogota', 'm-1')).resolves.toEqual({ id: 'm-1' });
    await expect(controller.list('bogota')).resolves.toEqual([{ id: 'm-1' }]);
    await expect(controller.create('bogota', { title: 'X' } as any)).resolves.toEqual({ id: 'm-1' });
    await expect(controller.update('bogota', 'm-1', { title: 'Y' } as any)).resolves.toEqual({ id: 'm-1' });
    await expect(controller.delete('bogota', 'm-1')).resolves.toEqual({ success: true });

    expect(service.findById).toHaveBeenCalledWith('m-1', 'bogota');
    expect(service.findAll).toHaveBeenCalledWith('bogota');
    expect(service.create).toHaveBeenCalledWith('bogota', { title: 'X' });
    expect(service.update).toHaveBeenCalledWith('bogota', 'm-1', { title: 'Y' });
    expect(service.delete).toHaveBeenCalledWith('bogota', 'm-1');
  });

  it('FormatController delegates CRUD operations', async () => {
    const service = {
      findById: jest.fn().mockResolvedValue({ id: 1 }),
      findAll: jest.fn().mockResolvedValue([{ id: 1 }]),
      create: jest.fn().mockResolvedValue({ id: 1 }),
      update: jest.fn().mockResolvedValue({ id: 1 }),
      delete: jest.fn().mockResolvedValue(undefined),
    } as any;

    const controller = new FormatController(service);

    await expect(controller.getById('bogota', '1')).resolves.toEqual({ id: 1 });
    await expect(controller.list('bogota')).resolves.toEqual([{ id: 1 }]);
    await expect(controller.create('bogota', { name: '2D' } as any)).resolves.toEqual({ id: 1 });
    await expect(controller.update('bogota', '1', { name: '3D' } as any)).resolves.toEqual({ id: 1 });
    await expect(controller.delete('bogota', '1')).resolves.toEqual({ success: true });

    expect(service.findById).toHaveBeenCalledWith('1', 'bogota');
    expect(service.findAll).toHaveBeenCalledWith('bogota');
    expect(service.create).toHaveBeenCalledWith('bogota', { name: '2D' });
    expect(service.update).toHaveBeenCalledWith('bogota', '1', { name: '3D' });
    expect(service.delete).toHaveBeenCalledWith('bogota', '1');
  });

  it('LanguageController delegates CRUD operations', async () => {
    const service = {
      findById: jest.fn().mockResolvedValue({ id: 1 }),
      findAll: jest.fn().mockResolvedValue([{ id: 1 }]),
      create: jest.fn().mockResolvedValue({ id: 1 }),
      update: jest.fn().mockResolvedValue({ id: 1 }),
      delete: jest.fn().mockResolvedValue(undefined),
    } as any;

    const controller = new LanguageController(service);

    await expect(controller.getById('bogota', '1')).resolves.toEqual({ id: 1 });
    await expect(controller.list('bogota')).resolves.toEqual([{ id: 1 }]);
    await expect(controller.create('bogota', { name: 'ES' } as any)).resolves.toEqual({ id: 1 });
    await expect(controller.update('bogota', '1', { name: 'EN' } as any)).resolves.toEqual({ id: 1 });
    await expect(controller.delete('bogota', '1')).resolves.toEqual({ success: true });

    expect(service.findById).toHaveBeenCalledWith('1', 'bogota');
    expect(service.findAll).toHaveBeenCalledWith('bogota');
    expect(service.create).toHaveBeenCalledWith('bogota', { name: 'ES' });
    expect(service.update).toHaveBeenCalledWith('bogota', '1', { name: 'EN' });
    expect(service.delete).toHaveBeenCalledWith('bogota', '1');
  });

  it('ShowSeatStatusController delegates CRUD and findByCode', async () => {
    const service = {
      findById: jest.fn().mockResolvedValue({ id: 1 }),
      findAll: jest.fn().mockResolvedValue([{ id: 1 }]),
      findByCode: jest.fn().mockResolvedValue({ id: 1, code: 'AVAILABLE' }),
      create: jest.fn().mockResolvedValue({ id: 1 }),
      update: jest.fn().mockResolvedValue({ id: 1 }),
      delete: jest.fn().mockResolvedValue(undefined),
    } as any;

    const controller = new ShowSeatStatusController(service);

    await expect(controller.getById('bogota', '1')).resolves.toEqual({ id: 1 });
    await expect(controller.list('bogota')).resolves.toEqual([{ id: 1 }]);
    await expect(controller.getByCode('bogota', 'AVAILABLE')).resolves.toEqual({ id: 1, code: 'AVAILABLE' });
    await expect(controller.create('bogota', { code: 'HELD' } as any)).resolves.toEqual({ id: 1 });
    await expect(controller.update('bogota', '1', { code: 'SOLD' } as any)).resolves.toEqual({ id: 1 });
    await expect(controller.delete('bogota', '1')).resolves.toEqual({ success: true });

    expect(service.findById).toHaveBeenCalledWith('1', 'bogota');
    expect(service.findAll).toHaveBeenCalledWith('bogota');
    expect(service.findByCode).toHaveBeenCalledWith('AVAILABLE', 'bogota');
    expect(service.create).toHaveBeenCalledWith('bogota', { code: 'HELD' });
    expect(service.update).toHaveBeenCalledWith('bogota', '1', { code: 'SOLD' });
    expect(service.delete).toHaveBeenCalledWith('bogota', '1');
  });
});
