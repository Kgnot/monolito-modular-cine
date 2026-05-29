import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SHOW_SEAT_REPOSITORY } from '../persistence/repository/tokens';
import type { ShowSeatRepository } from '../domain/repositories/ShowSeatRepository';
import { ShowSeat } from '../domain/entities/ShowSeat';
import { ShowSeatResponseDto } from '../application/dto/showSeat.dto';
import { CreateShowSeatDto, UpdateShowSeatDto } from '../application/dto/create-show-seat.dto';
import { toShowSeatResponse } from '../application/mappers/showSeat.mapper';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ShowSeatService {
  constructor(@Inject(SHOW_SEAT_REPOSITORY) private readonly repo: ShowSeatRepository) {}

  async findAll(city: string, showId?: string): Promise<ShowSeatResponseDto[]> {
    const seats = await this.repo.findAll(city, showId);
    return seats.map(toShowSeatResponse);
  }

  async findById(id: string, city: string): Promise<ShowSeatResponseDto | null> {
    const seat = await this.repo.findById(id, city);
    return seat ? toShowSeatResponse(seat) : null;
  }

  async create(dto: CreateShowSeatDto, city: string): Promise<ShowSeatResponseDto> {
    const reservedUntil = dto.reservedUntil ? new Date(dto.reservedUntil) : null;
    const seat = new ShowSeat(
      uuidv4(),
      dto.showId,
      dto.seatId,
      dto.statusId,
      reservedUntil,
      dto.customerId || null,
    );

    await this.repo.save(seat, city);
    return toShowSeatResponse(seat);
  }

  async update(id: string, dto: UpdateShowSeatDto, city: string): Promise<ShowSeatResponseDto> {
    const seat = await this.repo.findById(id, city);
    if (!seat) {
      throw new NotFoundException(`ShowSeat with id ${id} not found`);
    }

    if (dto.statusId !== undefined) seat.statusId = dto.statusId;
    if (dto.reservedUntil !== undefined) seat.reservedUntil = new Date(dto.reservedUntil);
    if (dto.customerId !== undefined) seat.customerId = dto.customerId;

    await this.repo.save(seat, city);
    return toShowSeatResponse(seat);
  }

  async delete(id: string, city: string): Promise<void> {
    const seat = await this.repo.findById(id, city);
    if (!seat) {
      throw new NotFoundException(`ShowSeat with id ${id} not found`);
    }
    await this.repo.delete(id, city);
  }
}
