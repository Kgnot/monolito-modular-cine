import { ScheduleShowRequest, ScheduleShowResponse } from './dto/scheduleShow.dto';
import { HoldSeatRequest, HoldSeatResponse } from './dto/holdSeat.dto';
import { ConfirmSeatRequest, ConfirmSeatResponse } from './dto/confirmSeat.dto';
import { ReleaseSeatRequest, ReleaseSeatResponse } from './dto/releaseSeat.dto';

export interface SchedulingApi {
  scheduleShow(city: string, dto: ScheduleShowRequest): Promise<ScheduleShowResponse>;
  holdSeat(city: string, dto: HoldSeatRequest): Promise<HoldSeatResponse>;
  confirmSeat(city: string, dto: ConfirmSeatRequest): Promise<ConfirmSeatResponse>;
  releaseSeat(city: string, dto: ReleaseSeatRequest): Promise<ReleaseSeatResponse>;
}
