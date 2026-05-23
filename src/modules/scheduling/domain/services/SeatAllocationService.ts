import { Inject, Injectable } from '@nestjs/common';
import { ShowRepository } from '../repositories/ShowRepository';
import { Show } from '../entities/Show';
import { City } from '../../../../database/region';
import { TypeOrmUnitOfWork } from '../../infrastructure/persistence/unit-of-work/TypeOrmUnitOfWork';
import { GeoDatasourceService } from '../../../../database/geo-datasource.service';
import { SHOW_REPOSITORY } from '../../persistence/repository/tokens';

@Injectable()
export class SeatAllocationService {
  constructor(
    @Inject(SHOW_REPOSITORY) private readonly showRepository: ShowRepository,
    private readonly geoDatasource: GeoDatasourceService,
  ) {}

  async scheduleShow(city: string, show: Show): Promise<void> {
    // validate times and conflicts
    show.validateTimes();
    const conflicts = await this.showRepository.findConflictingShows(show.auditoriumId, show.startTime, show.endTime, city);
    if (conflicts && conflicts.length) throw new Error('Conflicting shows in auditorium');

    // save show (no transaction needed for simple create)
    await this.showRepository.save(show, city);
  }

  async holdSeat(city: string, showId: string, seatLabel: string, ttlSeconds = 600): Promise<{ seatId: string; holdUntil: Date | null }> {
    // simple implementation: load show, find seat, set holdUntil and save
    const show = await this.showRepository.findById(showId, city);
    if (!show) throw new Error('Show not found');
    const seat = show.seats.find(s => s.seatLabel === seatLabel);
    if (!seat) throw new Error('Seat not found');
    // check availability
    if (seat.orderId) throw new Error('Seat already sold');
    const now = new Date();
    seat.holdUntil = new Date(now.getTime() + ttlSeconds * 1000);

    // use UoW to persist
    const uow = new TypeOrmUnitOfWork(this.geoDatasource, city as City);
    await uow.start();
    try {
      await this.showRepository.save(show, city);
      await uow.commit();
      return { seatId: seat.id, holdUntil: seat.holdUntil };
    } catch (err) {
      await uow.rollback();
      throw err;
    }
  }

  async confirmSeat(city: string, showId: string, seatLabel: string, orderId: string): Promise<void> {
    const uow = new TypeOrmUnitOfWork(this.geoDatasource, city as City);
    await uow.start();
    try {
      const show = await this.showRepository.findById(showId, city);
      if (!show) throw new Error('Show not found');
      const seat = show.seats.find(s => s.seatLabel === seatLabel);
      if (!seat) throw new Error('Seat not found');
      if (seat.orderId) throw new Error('Seat already sold');
      seat.orderId = orderId;
      seat.holdUntil = null;
      await this.showRepository.save(show, city);
      await uow.commit();
    } catch (err) {
      await uow.rollback();
      throw err;
    }
  }
}
