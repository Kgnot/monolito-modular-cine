import { Inject, Injectable } from '@nestjs/common';
import {
  ConfirmSeatRequestDto,
  HoldSeatRequestDto,
  HoldSeatResponseDto,
  ScheduleShowRequestDto,
  ScheduleShowResponseDto,
  SchedulingPort,
} from '../scheduling.port';
import {type SchedulingApi} from '@modules/scheduling/api';
import { SCHEDULING_API } from '@modules/scheduling/persistence/repository/tokens';

@Injectable()
export class LocalSchedulingPortAdapter implements SchedulingPort {
  constructor(@Inject(SCHEDULING_API) private readonly api: SchedulingApi) {}

  scheduleShow(
    city: string,
    dto: ScheduleShowRequestDto,
  ): Promise<ScheduleShowResponseDto> {
    return this.api.scheduleShow(city, dto);
  }
  holdSeat(
    city: string,
    dto: HoldSeatRequestDto,
  ): Promise<HoldSeatResponseDto> {
    return this.api.holdSeat(city, dto);
  }
  confirmSeat(
    city: string,
    dto: ConfirmSeatRequestDto,
  ): Promise<{ success: boolean }> {
    return this.api.confirmSeat(city, dto);
  }
}
