import { Inject, Injectable } from '@nestjs/common';
import type { ShowRepository } from '../repositories/ShowRepository';
import type { Show } from '../entities/Show';
import { City } from '../../../../database/region';
import { TypeOrmUnitOfWork } from '../../infrastructure/persistence/unit-of-work/TypeOrmUnitOfWork';
import { GeoDatasourceService } from '../../../../database/geo-datasource.service';
import { SHOW_REPOSITORY } from '../../persistence/repository/tokens';
import type { ShowSeatStatusRepository } from '../repositories/ShowSeatStatusRepository';
import { SHOW_SEAT_STATUS_REPOSITORY } from '../../persistence/repository/tokens';
import { SeatStatus } from '../../persistence/seat-status.enum';

@Injectable()
export class SeatAllocationService {
  constructor(
    @Inject(SHOW_REPOSITORY) private readonly showRepository: ShowRepository,
    @Inject(SHOW_SEAT_STATUS_REPOSITORY) private readonly showSeatStatusRepository: ShowSeatStatusRepository,
    private readonly geoDatasource: GeoDatasourceService,
  ) {}

  async scheduleShow(city: string, show: Show): Promise<void> {
    show.validateSchedule();
    const startTime = show.startTime as Date;
    const durationMin = show.durationMin as number;
    const conflicts = await this.showRepository.findConflictingShows(show.auditoriumId, startTime, durationMin, city);
    if (conflicts && conflicts.length) throw new Error('Conflicting shows in auditorium');

    const available = await this.showSeatStatusRepository.findByCode('AVAILABLE', city);
    if (!available) throw new Error('AVAILABLE seat status not found');
    show.seats.forEach(seat => {
      seat.statusId = available.id;
      seat.showId = show.id;
    });

    await this.showRepository.save(show, city);
  }

  async holdSeat(city: string, showId: string, seatId: string, customerId: string, ttlSeconds = 600): Promise<{ seatId: string; reservedUntil: Date | null }> {
    const show = await this.showRepository.findById(showId, city);
    if (!show) throw new Error('Show not found');
    const seat = show.seats.find(s => s.seatId === seatId);
    if (!seat) throw new Error('Seat not found');
    if (seat.statusId !== SeatStatus.AVAILABLE) throw new Error('Seat is not available');
    const now = new Date();
    seat.reservedUntil = new Date(now.getTime() + ttlSeconds * 1000);
    seat.customerId = customerId;
    const held = await this.showSeatStatusRepository.findByCode('HELD', city);
    if (!held) throw new Error('HELD seat status not found');
    seat.statusId = held.id;

    const uow = new TypeOrmUnitOfWork(this.geoDatasource, city as City);
    await uow.start();
    try {
      const qr = uow.getQueryRunner();
      const lockedShow = await this.showRepository.findById(show.id, city, qr);
      if (!lockedShow) throw new Error('Show disappeared');
      const lockedSeat = lockedShow.seats.find(s => s.seatId === seatId) as any;
      if (!lockedSeat) throw new Error('Seat not found after lock');
        if (lockedSeat.statusId !== SeatStatus.AVAILABLE) throw new Error('Seat is not available');
      lockedSeat.reservedUntil = seat.reservedUntil;
      lockedSeat.customerId = customerId;
      lockedSeat.statusId = held.id;
      await this.showRepository.save(lockedShow, city, qr);
      await uow.commit();
      return { seatId: lockedSeat.id, reservedUntil: lockedSeat.reservedUntil };
    } catch (err) {
      await uow.rollback();
      throw err;
    }
  }

  async releaseSeat(city: string, showId: string, seatId: string): Promise<void> {
    const uow = new TypeOrmUnitOfWork(this.geoDatasource, city as City);
    await uow.start();
    try {
      const qr = uow.getQueryRunner();
      const lockedShow = await this.showRepository.findById(showId, city, qr);
      if (!lockedShow) throw new Error('Show not found');
      const seat = lockedShow.seats.find(s => s.seatId === seatId) as any;
      if (!seat) throw new Error('Seat not found');

      // Only release if hold expired or not held
      const now = new Date();
      if (seat.reservedUntil && seat.reservedUntil > now) {
        throw new Error('Seat hold not expired');
      }

      const available = await this.showSeatStatusRepository.findByCode('AVAILABLE', city);
      if (!available) throw new Error('AVAILABLE seat status not found');

      seat.statusId = available.id;
      seat.customerId = null;
      seat.reservedUntil = null;

      await this.showRepository.save(lockedShow, city, qr);
      await uow.commit();
    } catch (err) {
      await uow.rollback();
      throw err;
    }
  }

  async confirmSeat(city: string, showId: string, seatId: string, customerId: string): Promise<void> {
    const uow = new TypeOrmUnitOfWork(this.geoDatasource, city as City);
    await uow.start();
    try {
      const qr = uow.getQueryRunner();
      const lockedShow = await this.showRepository.findById(showId, city, qr);
      if (!lockedShow) throw new Error('Show not found');
      const seat = lockedShow.seats.find(s => s.seatId === seatId) as any;
      if (!seat) throw new Error('Seat not found');
      if (seat.customerId !== customerId) throw new Error('Seat does not belong to this customer');
      const sold = await this.showSeatStatusRepository.findByCode('SOLD', city);
      if (!sold) throw new Error('SOLD seat status not found');
      seat.reservedUntil = null;
      seat.statusId = sold.id;
      await this.showRepository.save(lockedShow, city, qr);
      await uow.commit();
    } catch (err) {
      await uow.rollback();
      throw err;
    }
  }
}
