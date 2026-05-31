import { Injectable, Logger } from '@nestjs/common';
import { TypeOrmUnitOfWork } from '../../utils/unit-of-work';
import { City } from '@database/region';

export interface ReleaseSeatCommand {
  city: string;
  showId: string;
  seatId: string;
}

@Injectable()
export class ReleaseSeatUseCase {
  private readonly logger = new Logger(ReleaseSeatUseCase.name);
  private availableStatusId: number | null = null;

  constructor(private readonly work: TypeOrmUnitOfWork) {}

  async execute(cmd: ReleaseSeatCommand): Promise<void> {
    const { city, showId, seatId } = cmd;

    if (!showId) throw new Error('showId is required');
    if (!seatId) throw new Error('seatId is required');

    await this.work.execute(city as City, async (factory) => {
      const availableStatusId = await this.getAvailableStatusId(city as City, factory);

      // 1. Verificar que existe la reservación y no está expirada
      const reservationResult = await factory
        .seatReservationRepository()
        .findByShowSeatId(seatId);

      if (reservationResult.isError()) throw reservationResult.getError();
      const reservation = reservationResult.getValue();

      if (reservation) {
        const now = new Date();
        if (reservation.reservedUntil > now) {
          throw new Error('Seat hold not expired');
        }
        // Borrar la reservación
        const deleteResult = await factory
          .seatReservationRepository()
          .deleteByShowSeatId(seatId);
        if (deleteResult.isError()) throw deleteResult.getError();
      }

      // 2. UPDATE atómico — volver a AVAILABLE
      const releaseResult = await factory.showSeatRepository().releaseSeat({
        showId,
        seatId,
        availableStatusId,
      });

      if (releaseResult.isError()) throw releaseResult.getError();
      const { affected } = releaseResult.getValue();

      if (affected === 0) {
        this.logger.warn(`Silla no encontrada o ya disponible — seatId: ${seatId}`);
        throw new Error('Seat not found or already available');
      }

      this.logger.debug(`Seat liberado — seatId: ${seatId}`);
    });
  }

  private async getAvailableStatusId(
    city: City,
    factory: any,
  ): Promise<number> {
    if (this.availableStatusId !== null) return this.availableStatusId;

    const result = await factory.showSeatStatusRepository().findByCode('AVAILABLE');
    if (result.isError()) throw result.getError();
    const status = result.getValue();
    if (!status) throw new Error('AVAILABLE seat status not found');

    this.availableStatusId = status.id;
    return this.availableStatusId || -1;
  }
}