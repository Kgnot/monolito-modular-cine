import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../persistence/repository/tokens';
import type { GeoRepositoryFactory } from '../persistence/factory/geo-city-repository.factory';
import { City } from '@database/region';
import { ShowSeatResponseDto } from '../controller/dto/showSeat.dto';
import { CreateShowSeatDto, UpdateShowSeatDto } from '../controller/dto/create-show-seat.dto';
import { toShowSeatResponse } from '../controller/mappers/showSeat.mapper';
import { ShowSeat } from '../persistence/entity/showSeat.entity';

@Injectable()
export class ShowSeatService {
  constructor(
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory,
  ) {}

  async findAll(city: string, showId?: string, customerId?: string): Promise<ShowSeatResponseDto[]> {
    const result = await this.geoFactory
      .forCity(city as City)
      .showSeatRepository()
      .findAll(showId);
    if (result.isError()) return [];
    const seats = customerId
      ? result.getValue().filter((seat) => seat.customerId === customerId)
      : result.getValue();
    return seats.map(toShowSeatResponse);
  }

  async findActiveByCustomerId(city: string, customerId: string): Promise<ShowSeatResponseDto[]> {
    const result = await this.geoFactory
      .forCity(city as City)
      .showSeatRepository()
      .findActiveByCustomerId(customerId);
    if (result.isError()) return [];
    return result.getValue().map(toShowSeatResponse);
  }

  async findById(id: string, city: string): Promise<ShowSeatResponseDto | null> {
    const result = await this.geoFactory
      .forCity(city as City)
      .showSeatRepository()
      .findById(id);
    if (result.isError()) return null;
    return toShowSeatResponse(result.getValue());
  }

  async findBySeatId(seatId: string, city: string): Promise<ShowSeatResponseDto | null> {
    const result = await this.geoFactory
      .forCity(city as City)
      .showSeatRepository()
      .findBySeatId(seatId);
    if (result.isError()) return null;
    return toShowSeatResponse(result.getValue());
  }

  async create(dto: CreateShowSeatDto, city: string): Promise<ShowSeatResponseDto> {
    const seat = new ShowSeat();
    seat.showId = dto.showId;
    seat.seatId = dto.seatId;
    seat.statusId = dto.statusId;
    seat.reservedUntil = dto.reservedUntil ? new Date(dto.reservedUntil) : null;
    seat.customerId = dto.customerId ?? null;

    const result = await this.geoFactory
      .forCity(city as City)
      .showSeatRepository()
      .save(seat);
    if (result.isError()) throw result.getError();

    const saved = await this.geoFactory
      .forCity(city as City)
      .showSeatRepository()
      .findById(seat.id);
    if (saved.isError()) throw saved.getError();
    return toShowSeatResponse(saved.getValue());
  }

  async update(id: string, dto: UpdateShowSeatDto, city: string): Promise<ShowSeatResponseDto> {
    const repo = this.geoFactory.forCity(city as City).showSeatRepository();

    const findResult = await repo.findById(id);
    if (findResult.isError() || !findResult.getValue()) {
      throw new NotFoundException(`ShowSeat with id ${id} not found`);
    }

    const seat = findResult.getValue();
    if (dto.statusId !== undefined) seat.statusId = dto.statusId;
    if (dto.reservedUntil !== undefined) seat.reservedUntil = new Date(dto.reservedUntil);
    if (dto.customerId !== undefined) seat.customerId = dto.customerId;

    const saveResult = await repo.save(seat);
    if (saveResult.isError()) throw saveResult.getError();
    return toShowSeatResponse(seat);
  }

  async delete(id: string, city: string): Promise<void> {
    const repo = this.geoFactory.forCity(city as City).showSeatRepository();

    const findResult = await repo.findById(id);
    if (findResult.isError() || !findResult.getValue()) {
      throw new NotFoundException(`ShowSeat with id ${id} not found`);
    }

    const deleteResult = await repo.delete(id);
    if (deleteResult.isError()) throw deleteResult.getError();
  }
}