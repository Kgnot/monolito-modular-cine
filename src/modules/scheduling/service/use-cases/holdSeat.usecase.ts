import { Injectable, Logger } from '@nestjs/common';
import { TypeOrmUnitOfWork } from '../../utils/unit-of-work';
import { City } from '@database/region';
import { CityRepositoryFactory } from '@modules/scheduling/persistence/factory/geo-city-repository.factory';
import { SeatNotAvailableOrDoesNotExistException } from '@/saga/booking/error/booking.error';

export interface HoldSeatCommand {
  city: string;
  showId: string;
  seatId: string;
  customerId: string;
  saleId?: string;
  ttlSeconds?: number;
}

@Injectable()
export class HoldSeatUseCase {
  private logger = new Logger('HoldSeatUseCase');
  private heldStatusId: number | null = null;

  constructor(private readonly work: TypeOrmUnitOfWork) {}

  async execute(
    cmd: HoldSeatCommand,
  ): Promise<{ seatId: string; reservedUntil: Date | null }> {
    const { city, showId, seatId, customerId, saleId, ttlSeconds = 600 } = cmd;
    this.logger.debug(`Iniciando hold — seatId: ${seatId}, showId: ${showId}, city: ${city}`);

    if (!showId) throw new Error('showId is required');
    if (!seatId) throw new Error('seatId is required');
    if (!customerId) throw new Error('customerId is required');

    return this.work.execute(city as City, async (factory) => {
      const heldStatusId = await this.getHeldStatusId(factory);
      const reservedUntil = new Date(Date.now() + ttlSeconds * 1000);

      this.logger.debug(`Ejecutando UPDATE atómico — heldStatusId: ${heldStatusId}`);

      // 1. UPDATE atómico en show_seat — solo cambia el status
      const holdResult = await factory.showSeatRepository().holdSeat({
        showId,
        seatId,
        heldStatusId,
      });

      if (holdResult.isError()) {
        this.logger.error(`Error en holdSeat: ${holdResult.getError()?.message}`);
        throw holdResult.getError();
      }

      const { affected } = holdResult.getValue();
      const showSeatId = seatId;

      if (affected === 0) {
        this.logger.warn(`Silla no disponible — seatId: ${seatId}, showId: ${showId}`);
        throw new SeatNotAvailableOrDoesNotExistException(seatId, showId);
      }

      // 2. Crear la reservación en seat_reservation
      const reservationResult = await factory
        .seatReservationRepository()
        .create({ showSeatId, customerId, saleId, reservedUntil });

      if (reservationResult.isError()) {
        this.logger.error(`Error creando reservación: ${reservationResult.getError()?.message}`);
        throw reservationResult.getError();
      }

      this.logger.debug(`Hold exitoso — seatId: ${seatId}, reservedUntil: ${reservedUntil.toISOString()}`);
      return { seatId, reservedUntil };
    });
  }

  private async getHeldStatusId(
    factory: CityRepositoryFactory,
  ): Promise<number> {
    if (this.heldStatusId !== null) {
      this.logger.debug(`heldStatusId desde cache: ${this.heldStatusId}`);
      return this.heldStatusId;
    }

    this.logger.debug('heldStatusId no cacheado, consultando BD...');
    const result = await factory.showSeatStatusRepository().findByCode('HELD');
    if (result.isError()) throw result.getError();
    const status = result.getValue();
    if (!status) throw new Error('HELD seat status not found');

    this.heldStatusId = status.id;
    this.logger.debug(`heldStatusId cacheado: ${this.heldStatusId}`);
    return this.heldStatusId;
  }
}