import { Inject, Injectable, Logger } from '@nestjs/common';
import {
  ConfirmSeatRequestDto,
  HoldSeatRequestDto,
  HoldSeatResponseDto,
  ReleaseSeatRequestDto,
  ScheduleShowRequestDto,
  ScheduleShowResponseDto,
  SchedulingPort,
} from '@/saga/ports';
import { type SchedulingApi } from '@modules/scheduling/api';
import { SCHEDULING_API } from '@modules/scheduling/persistence/repository/tokens';

@Injectable()
export class LocalSchedulingPortAdapter implements SchedulingPort {
  private logger = new Logger('LocalSchedulingPortAdapter');
  constructor(@Inject(SCHEDULING_API) private readonly api: SchedulingApi) {}

  async releaseSeat(
    city: string,
    dto: ReleaseSeatRequestDto,
  ): Promise<{ success: boolean }> {
    return this.api.releaseSeat(city, dto);
  }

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
    this.logger.debug('Entramos a hold seat - port, con dto: ', dto);

    return this.api.holdSeat(city, dto);
  }
  confirmSeat(
    city: string,
    dto: ConfirmSeatRequestDto,
  ): Promise<{ success: boolean }> {
    return this.api.confirmSeat(city, dto);
  }
}
