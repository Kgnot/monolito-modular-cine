import { Injectable } from '@nestjs/common';
import { SeatAllocationService } from '../../../domain/services/SeatAllocationService';

@Injectable()
export class ReleaseSeatUseCase {
  constructor(private readonly seatService: SeatAllocationService) {}

  async execute(city: string, dto: { showId: string; seatId: string }): Promise<void> {
    return this.seatService.releaseSeat(city, dto.showId, dto.seatId);
  }
}
