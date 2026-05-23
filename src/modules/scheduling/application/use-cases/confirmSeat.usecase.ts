import { Injectable } from '@nestjs/common';
import { SeatAllocationService } from '../../domain/services/SeatAllocationService';
import { ConfirmSeatRequestDto } from '../dto/confirmSeat.request';

@Injectable()
export class ConfirmSeatUseCase {
  constructor(private readonly seatService: SeatAllocationService) {}

  async execute(city: string, dto: ConfirmSeatRequestDto) {
    await this.seatService.confirmSeat(city, dto.showId, dto.seatLabel, dto.orderId);
    return { success: true };
  }
}
