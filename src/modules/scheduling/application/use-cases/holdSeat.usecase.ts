import { Injectable } from '@nestjs/common';
import { SeatAllocationService } from '../../domain/services/SeatAllocationService';
import { HoldSeatRequestDto } from '../dto/holdSeat.request';
import { HoldSeatResponseDto } from '../dto/holdSeat.response';

@Injectable()
export class HoldSeatUseCase {
  constructor(private readonly seatService: SeatAllocationService) {}

  async execute(city: string, dto: HoldSeatRequestDto): Promise<HoldSeatResponseDto> {
    const res = await this.seatService.holdSeat(city, dto.showId, dto.seatId, dto.customerId, dto.holdTtlSeconds);
    return { seatId: res.seatId, showId: dto.showId, customerId: dto.customerId, reservedUntil: res.reservedUntil ? res.reservedUntil.toISOString() : null };
  }
}
