import { Controller, Post, Body, Param, Inject, UsePipes, ValidationPipe } from '@nestjs/common';
import type { SchedulingApi } from '../api/scheduling.api';
import { SCHEDULING_API } from '../persistence/repository/tokens';
import { ScheduleShowRequestDto } from '../application/dto/scheduleShow.request';
import { HoldSeatRequestDto } from '../application/dto/holdSeat.request';
import { ConfirmSeatRequestDto } from '../application/dto/confirmSeat.request';
import { ReleaseSeatRequestDto } from '../application/dto/releaseSeat.request';

@Controller('scheduling/:city')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class SchedulingController {
  constructor(@Inject(SCHEDULING_API) private readonly api: SchedulingApi) {}

  @Post('show')
  async scheduleShow(@Param('city') city: string, @Body() dto: ScheduleShowRequestDto) {
    return this.api.scheduleShow(city, dto);
  }

  @Post('hold')
  async holdSeat(@Param('city') city: string, @Body() dto: HoldSeatRequestDto) {
    return this.api.holdSeat(city, dto);
  }

  @Post('confirm')
  async confirmSeat(@Param('city') city: string, @Body() dto: ConfirmSeatRequestDto) {
    return this.api.confirmSeat(city, dto);
  }

  @Post('release')
  async releaseSeat(@Param('city') city: string, @Body() dto: ReleaseSeatRequestDto) {
    return this.api.releaseSeat(city, dto);
  }
}
