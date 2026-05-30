import { Injectable, Logger } from '@nestjs/common';
import { TypeOrmUnitOfWork } from '../../utils/unit-of-work';
import { City } from '@database/region';
import { CityRepositoryFactory } from '@modules/scheduling/persistence/factory/geo-city-repository.factory';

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
  private heldStatusId: number | null = null;

  constructor(private readonly work: TypeOrmUnitOfWork) {}

  async execute(
    cmd: HoldSeatCommand,
  ): Promise<{ seatId: string; reservedUntil: Date | null }> {
    const { city, showId, seatId, customerId, ttlSeconds = 600 } = cmd;
    this.logger.debug(`Iniciando hold — seatId: ${seatId}, showId: ${showId}, city: ${city}`);

    if (!showId) throw new Error('showId is required');
    if (!seatId) throw new Error('seatId is required');
    if (!customerId) throw new Error('customerId is required');

    return this.work.execute(city as City, async (factory) => {
      const heldStatusId = await this.getHeldStatusId(city as City, factory);
      const reservedUntil = new Date(Date.now() + ttlSeconds * 1000);

      this.logger.debug(`Ejecutando UPDATE atómico — heldStatusId: ${heldStatusId}`);

      const holdResult = await factory.showSeatRepository().holdSeat({
        showId,
        seatId,
        customerId,
        heldStatusId,
        reservedUntil,
      });

      if (holdResult.isError()) {
        this.logger.error(`Error en holdSeat: ${holdResult.getError()?.message}`);
        throw holdResult.getError();
      }

      const { affected } = holdResult.getValue();

      if (affected === 0) {
        this.logger.warn(`Silla no disponible — seatId: ${seatId}, showId: ${showId}`);
        throw new Error('Seat is not available or does not exist');
      }

      this.logger.debug(`Hold exitoso — seatId: ${seatId}, reservedUntil: ${reservedUntil.toISOString()}`);
      return { seatId, reservedUntil };
    });
  }

  private async getHeldStatusId(
    city: City,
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