import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SHOW_SEAT_REPOSITORY } from '../persistence/repository/tokens';
import type { ShowSeatRepository } from '../domain/repositories/ShowSeatRepository';
import { ShowSeatResponseDto } from '../application/dto/showSeat.dto';
import { toShowSeatResponse } from '../application/mappers/showSeat.mapper';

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
}
