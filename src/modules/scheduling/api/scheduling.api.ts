import { ScheduleShowRequestDto } from '../application/dto/scheduleShow.request';
import { ScheduleShowResponseDto } from '../application/dto/scheduleShow.response';
import { HoldSeatRequestDto } from '../application/dto/holdSeat.request';
import { HoldSeatResponseDto } from '../application/dto/holdSeat.response';
import { ConfirmSeatRequestDto } from '../application/dto/confirmSeat.request';
import { ReleaseSeatRequestDto } from '../application/dto/releaseSeat.request';

export interface SchedulingApi {
  scheduleShow(city: string, dto: ScheduleShowRequestDto): Promise<ScheduleShowResponseDto>;
  holdSeat(city: string, dto: HoldSeatRequestDto): Promise<HoldSeatResponseDto>;
  confirmSeat(city: string, dto: ConfirmSeatRequestDto): Promise<{ success: boolean }>;
  releaseSeat(city: string, dto: ReleaseSeatRequestDto): Promise<{ success: boolean }>;
}
