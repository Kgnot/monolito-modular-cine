import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../persistence/repository/tokens';
import type { GeoRepositoryFactory } from '../persistence/factory/geo-city-repository.factory';
import { City } from '@database/region';
import { SeatReservation } from '@modules/scheduling/persistence/entity';
import { ShowService } from './show.service';
import { ShowResponseDto } from '../controller/dto/show.dto';

export interface SeatReservationDto {
  id: string;
  showSeatId: string;
  customerId: string;
  saleId: string | null;
  reservedUntil: string;
  createdAt: string;
}

export interface SeatReservationShowSummaryDto {
  showId: string;
  movie: ShowResponseDto['movie'];
  startTime: string;
  durationMin: number | null;
  auditorium: ShowResponseDto['auditorium'];
}

export interface SeatReservationWithShowDto extends SeatReservationDto {
  show: SeatReservationShowSummaryDto | null;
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

function toShowSummary(show: ShowResponseDto): SeatReservationShowSummaryDto {
  return {
    showId: show.id,
    movie: show.movie,
    startTime: show.startTime,
    durationMin: show.durationMin,
    auditorium: show.auditorium,
  };
}

@Injectable()
export class SeatReservationService {
  constructor(
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory,
    private readonly showService: ShowService,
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

  private async enrichManyWithShow(
    entities: SeatReservation[],
    city: string,
  ): Promise<SeatReservationWithShowDto[]> {
    const showIds = [...new Set(entities.map((entity) => entity.showSeat?.showId).filter(Boolean) as string[])];
    const showEntries = await Promise.all(
      showIds.map(async (showId) => {
        const show = await this.showService.findById(showId, city);
        return [showId, show ? toShowSummary(show) : null] as const;
      }),
    );
    const showMap = new Map(showEntries);

    return entities.map((entity) => {
      const showId = entity.showSeat?.showId ?? null;
      return {
        ...toDto(entity),
        show: showId ? showMap.get(showId) ?? null : null,
      };
    });
  }

  async findBySaleId(saleId: string, city: string): Promise<SeatReservationWithShowDto[]> {
    const result = await this.geoFactory
      .forCity(city as City)
      .seatReservationRepository()
      .findBySaleId(saleId);
    if (result.isError()) return [];
    return this.enrichManyWithShow(result.getValue(), city);
  }

  async findActiveBySaleId(saleId: string, city: string): Promise<SeatReservationWithShowDto[]> {
    const result = await this.geoFactory
      .forCity(city as City)
      .seatReservationRepository()
      .findActiveBySaleId(saleId);
    if (result.isError()) return [];
    return this.enrichManyWithShow(result.getValue(), city);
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