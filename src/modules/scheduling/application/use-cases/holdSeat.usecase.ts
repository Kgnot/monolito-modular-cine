import { Injectable } from '@nestjs/common';
import { SeatAllocationService } from '../../domain/services/SeatAllocationService';
import { HoldSeatRequestDto } from '../dto/holdSeat.request';

@Injectable()
export class HoldSeatUseCase {
  constructor(private readonly seatService: SeatAllocationService) {}

  async execute(city: string, dto: HoldSeatRequestDto) {
    const res = await this.seatService.holdSeat(city, dto.showId, dto.seatLabel, dto.holdTtlSeconds);
    return { seatId: res.seatId, showId: dto.showId, seatLabel: dto.seatLabel, holdUntil: res.holdUntil ? res.holdUntil.toISOString() : null };
  }
}
