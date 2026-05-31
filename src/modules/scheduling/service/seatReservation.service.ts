import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../persistence/repository/tokens';
import type { GeoRepositoryFactory } from '../persistence/factory/geo-city-repository.factory';
import { City } from '@database/region';
import { SeatReservation } from '@modules/scheduling/persistence/entity';

export interface SeatReservationDto {
  id: string;
  showSeatId: string;
  customerId: string;
  saleId: string | null;
  reservedUntil: string;
  createdAt: string;
}

function toDto(entity: SeatReservation): SeatReservationDto {
  return {
    id: entity.id,
    showSeatId: entity.showSeatId,
    customerId: entity.customerId,
    saleId: entity.saleId ?? null,
    reservedUntil: entity.reservedUntil.toISOString(),
    createdAt: entity.createdAt.toISOString(),
  };
}

@Injectable()
export class SeatReservationService {
  constructor(
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory,
  ) {}

  async findById(id: string, city: string): Promise<SeatReservationDto | null> {
    const result = await this.geoFactory
      .forCity(city as City)
      .seatReservationRepository()
      .findById(id);
    if (result.isError()) return null;
    const value = result.getValue();
    return value ? toDto(value) : null;
  }

  async findByShowSeatId(showSeatId: string, city: string): Promise<SeatReservationDto | null> {
    const result = await this.geoFactory
      .forCity(city as City)
      .seatReservationRepository()
      .findByShowSeatId(showSeatId);
    if (result.isError()) return null;
    const value = result.getValue();
    return value ? toDto(value) : null;
  }

  async findBySaleId(saleId: string, city: string): Promise<SeatReservationDto[]> {
    const result = await this.geoFactory
      .forCity(city as City)
      .seatReservationRepository()
      .findBySaleId(saleId);
    if (result.isError()) return [];
    return result.getValue().map(toDto);
  }

  async findActiveBySaleId(saleId: string, city: string): Promise<SeatReservationDto[]> {
    const result = await this.geoFactory
      .forCity(city as City)
      .seatReservationRepository()
      .findActiveBySaleId(saleId);
    if (result.isError()) return [];
    return result.getValue().map(toDto);
  }

  async findByCustomerId(customerId: string, city: string): Promise<SeatReservationDto[]> {
    const result = await this.geoFactory
      .forCity(city as City)
      .seatReservationRepository()
      .findByCustomerId(customerId);
    if (result.isError()) return [];
    return result.getValue().map(toDto);
  }

  async findActiveByCustomerId(customerId: string, city: string): Promise<SeatReservationDto[]> {
    const result = await this.geoFactory
      .forCity(city as City)
      .seatReservationRepository()
      .findActiveByCustomerId(customerId);
    if (result.isError()) return [];
    return result.getValue().map(toDto);
  }

  async delete(id: string, city: string): Promise<void> {
    const repo = this.geoFactory.forCity(city as City).seatReservationRepository();
    const findResult = await repo.findById(id);
    if (findResult.isError() || !findResult.getValue()) {
      throw new NotFoundException(`SeatReservation ${id} not found`);
    }
    const deleteResult = await repo.deleteById(id);
    if (deleteResult.isError()) throw deleteResult.getError();
  }
}