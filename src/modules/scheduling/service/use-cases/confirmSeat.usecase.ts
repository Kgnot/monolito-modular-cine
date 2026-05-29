import { Injectable } from '@nestjs/common';
import { TypeOrmUnitOfWork } from '../../utils/unit-of-work';
import { City } from '@database/region';

export interface ConfirmSeatCommand {
  city: string;
  showId: string;
  seatId: string;
  customerId: string;
}

@Injectable()
export class ConfirmSeatUseCase {
  constructor(private readonly work: TypeOrmUnitOfWork) {}

  async execute(cmd: ConfirmSeatCommand): Promise<void> {
    const { city, showId, seatId, customerId } = cmd;

    if (!showId) throw new Error('showId is required');
    if (!seatId) throw new Error('seatId is required');
    if (!customerId) throw new Error('customerId is required');

    await this.work.execute(city as City, async (factory) => {
      const showResult = await factory.showRepository().findById(showId);
      if (showResult.isError()) throw showResult.getError();
      const show = showResult.getValue();
      if (!show) throw new Error('Show not found');

      const seat = show.seats.find((s) => s.seatId === seatId);
      if (!seat) throw new Error('Seat not found');
      if (seat.customerId !== customerId) throw new Error('Seat does not belong to this customer');

      const soldResult = await factory.showSeatStatusRepository().findByCode('SOLD');
      if (soldResult.isError()) throw soldResult.getError();
      const sold = soldResult.getValue();
      if (!sold) throw new Error('SOLD seat status not found');

      seat.reservedUntil = null;
      seat.statusId = sold.id;

      const saveResult = await factory.showRepository().save(show);
      if (saveResult.isError()) throw saveResult.getError();
    });
  }
}