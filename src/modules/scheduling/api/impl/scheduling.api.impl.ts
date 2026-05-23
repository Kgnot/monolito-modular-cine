import { Injectable } from '@nestjs/common';
import { SchedulingApi } from '../scheduling.api';
import { ScheduleShowRequestDto } from '../../application/dto/scheduleShow.request';
import { ScheduleShowResponseDto } from '../../application/dto/scheduleShow.response';
import { HoldSeatRequestDto } from '../../application/dto/holdSeat.request';
import { HoldSeatResponseDto } from '../../application/dto/holdSeat.response';
import { ConfirmSeatRequestDto } from '../../application/dto/confirmSeat.request';
import { ScheduleShowUseCase } from '../../application/use-cases/scheduleShow.usecase';
import { HoldSeatUseCase } from '../../application/use-cases/holdSeat.usecase';
import { ConfirmSeatUseCase } from '../../application/use-cases/confirmSeat.usecase';

@Injectable()
export class SchedulingApiImpl implements SchedulingApi {
  constructor(
    private readonly scheduleUseCase: ScheduleShowUseCase,
    private readonly holdUseCase: HoldSeatUseCase,
    private readonly confirmUseCase: ConfirmSeatUseCase,
  ) {}

  async scheduleShow(city: string, dto: ScheduleShowRequestDto): Promise<ScheduleShowResponseDto> {
    return this.scheduleUseCase.execute(city, dto) as Promise<ScheduleShowResponseDto>;
  }

  async holdSeat(city: string, dto: HoldSeatRequestDto): Promise<HoldSeatResponseDto> {
    return this.holdUseCase.execute(city, dto) as Promise<HoldSeatResponseDto>;
  }

  async confirmSeat(city: string, dto: ConfirmSeatRequestDto): Promise<{ success: boolean }> {
    return this.confirmUseCase.execute(city, dto) as Promise<{ success: boolean }>;
  }
}
