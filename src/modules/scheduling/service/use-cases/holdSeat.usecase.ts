import { Injectable, Logger } from '@nestjs/common';
import { TypeOrmUnitOfWork } from '../../utils/unit-of-work';
import { City } from '@database/region';
import { SeatStatus } from '../../persistence/seat-status.enum';

export interface HoldSeatCommand {
  city: string;
  showId: string;
  seatId: string;
  customerId: string;
  ttlSeconds?: number;
}

@Injectable()
export class HoldSeatUseCase {
  private logger = new Logger('HoldSeatUseCase');
  constructor(private readonly work: TypeOrmUnitOfWork) {}

  async execute(
    cmd: HoldSeatCommand,
  ): Promise<{ seatId: string; reservedUntil: Date | null }> {
    const { city, showId, seatId, customerId, ttlSeconds = 600 } = cmd;
    this.logger.debug('Recibimos la peticion: silla: ', seatId);
    if (!showId) throw new Error('showId is required');
    if (!seatId) throw new Error('seatId is required');
    if (!customerId) throw new Error('customerId is required');

    return this.work.execute(city as City, async (factory) => {
      const showResult = await factory.showRepository().findById(showId);
      if (showResult.isError()) throw showResult.getError();
      const show = showResult.getValue();
      // this.logger.debug('Show: ', show);
      if (!show) throw new Error('Show not found');

      const seat = show.seats.find((s) => s.id === seatId);
      this.logger.debug('Seat: ', seat);
      if (!seat) throw new Error('Seat not found');
      if (seat.statusId !== SeatStatus.AVAILABLE)
        throw new Error('Seat is not available');

      const heldResult = await factory
        .showSeatStatusRepository()
        .findByCode('HELD');
      if (heldResult.isError()) throw heldResult.getError();
      const held = heldResult.getValue();
      if (!held) throw new Error('HELD seat status not found');

      const now = new Date();
      seat.reservedUntil = new Date(now.getTime() + ttlSeconds * 1000);
      seat.customerId = customerId;
      seat.statusId = held.id;

      const saveResult = await factory.showRepository().save(show);
      if (saveResult.isError()) throw saveResult.getError();

      return { seatId: seat.seatId, reservedUntil: seat.reservedUntil };
    });
  }
}
