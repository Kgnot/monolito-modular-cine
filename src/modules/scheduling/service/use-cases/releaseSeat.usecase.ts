import { Injectable } from '@nestjs/common';
import { TypeOrmUnitOfWork } from '../../utils/unit-of-work';
import { City } from '@database/region';

export interface ReleaseSeatCommand {
  city: string;
  showId: string;
  seatId: string;
}

@Injectable()
export class ReleaseSeatUseCase {
  constructor(private readonly work: TypeOrmUnitOfWork) {}

  async execute(cmd: ReleaseSeatCommand): Promise<void> {
    const { city, showId, seatId } = cmd;

    if (!showId) throw new Error('showId is required');
    if (!seatId) throw new Error('seatId is required');

    await this.work.execute(city as City, async (factory) => {
      const showResult = await factory.showRepository().findById(showId);
      if (showResult.isError()) throw showResult.getError();
      const show = showResult.getValue();
      if (!show) throw new Error('Show not found');

      const seat = show.seats.find((s) => s.seatId === seatId);
      if (!seat) throw new Error('Seat not found');

      const now = new Date();
      if (seat.reservedUntil && seat.reservedUntil > now) {
        throw new Error('Seat hold not expired');
      }

      const availableResult = await factory
        .showSeatStatusRepository()
        .findByCode('AVAILABLE');
      if (availableResult.isError()) throw availableResult.getError();
      const available = availableResult.getValue();
      if (!available) throw new Error('AVAILABLE seat status not found');

      seat.statusId = available.id;
      seat.customerId = null;
      seat.reservedUntil = null;

      const saveResult = await factory.showRepository().save(show);
      if (saveResult.isError()) throw saveResult.getError();
    });
  }
}