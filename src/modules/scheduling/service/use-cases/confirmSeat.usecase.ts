import { Injectable, Logger } from '@nestjs/common';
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
  private readonly logger = new Logger(ConfirmSeatUseCase.name);
  private soldStatusId: number | null = null;

  constructor(private readonly work: TypeOrmUnitOfWork) {}

  async execute(cmd: ConfirmSeatCommand): Promise<void> {
    const { city, showId, seatId, customerId } = cmd;

    if (!showId) throw new Error('showId is required');
    if (!seatId) throw new Error('seatId is required');
    if (!customerId) throw new Error('customerId is required');

    await this.work.execute(city as City, async (factory) => {
      // 1. Verificar que la reservación existe y pertenece al customer
      const reservationResult = await factory
        .seatReservationRepository()
        .findByShowSeatId(seatId);

      if (reservationResult.isError()) throw reservationResult.getError();
      const reservation = reservationResult.getValue();

      if (!reservation) throw new Error('No active reservation found for this seat');
      if (reservation.customerId !== customerId) {
        throw new Error('Seat does not belong to this customer');
      }

      const soldStatusId = await this.getSoldStatusId(city as City, factory);

      // 2. UPDATE atómico — cambiar status a SOLD
      const confirmResult = await factory.showSeatRepository().confirmSeat({
        showId,
        seatId,
        soldStatusId,
      });

      if (confirmResult.isError()) throw confirmResult.getError();
      const { affected } = confirmResult.getValue();

      if (affected === 0) {
        throw new Error('Seat not found or not in HELD status');
      }

      // 3. Borrar la reservación — ya no es necesaria
      const deleteResult = await factory
        .seatReservationRepository()
        .deleteByShowSeatId(seatId);

      if (deleteResult.isError()) throw deleteResult.getError();

      this.logger.debug(`Seat confirmado — seatId: ${seatId}, customerId: ${customerId}`);
    });
  }

  private async getSoldStatusId(city: City, factory: any): Promise<number> {
    if (this.soldStatusId !== null) return this.soldStatusId;

    const result = await factory.showSeatStatusRepository().findByCode('SOLD');
    if (result.isError()) throw result.getError();
    const status = result.getValue();
    if (!status) throw new Error('SOLD seat status not found');

    this.soldStatusId = status.id;
    return this.soldStatusId || -1;
  }
}