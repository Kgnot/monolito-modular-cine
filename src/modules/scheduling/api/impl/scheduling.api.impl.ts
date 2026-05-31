import { Injectable, Logger } from '@nestjs/common';
import { SchedulingApi } from '../scheduling.api';
import {
  ScheduleShowRequest,
  ScheduleShowResponse,
} from '../dto/scheduleShow.dto';
import { HoldSeatRequest, HoldSeatResponse } from '../dto/holdSeat.dto';
import {
  ConfirmSeatRequest,
  ConfirmSeatResponse,
} from '../dto/confirmSeat.dto';
import {
  ReleaseSeatRequest,
  ReleaseSeatResponse,
} from '../dto/releaseSeat.dto';
import { ScheduleShowUseCase } from '../../service/use-cases/scheduleShow.usecase';
import { HoldSeatUseCase } from '../../service/use-cases/holdSeat.usecase';
import { ConfirmSeatUseCase } from '../../service/use-cases/confirmSeat.usecase';
import { ReleaseSeatUseCase } from '../../service/use-cases/releaseSeat.usecase';

@Injectable()
export class SchedulingApiImpl implements SchedulingApi {
  private logger = new Logger('SchedulingApi');
  constructor(
    private readonly scheduleUseCase: ScheduleShowUseCase,
    private readonly holdUseCase: HoldSeatUseCase,
    private readonly confirmUseCase: ConfirmSeatUseCase,
    private readonly releaseUseCase: ReleaseSeatUseCase,
  ) {}

  async scheduleShow(
    city: string,
    dto: ScheduleShowRequest,
  ): Promise<ScheduleShowResponse> {
    const result = await this.scheduleUseCase.execute({
      city,
      movieId: dto.movieId,
      formatId: Number(dto.formatId),
      languageId: Number(dto.languageId),
      auditoriumId: dto.auditoriumId,
      startTime: new Date(dto.startTime),
      durationMin: Number(dto.durationMin),
      basePrice: dto.basePrice ?? null,
      seats: dto.seats || [],
    });

    return {
      id: result.id,
      movieId: dto.movieId,
      auditoriumId: dto.auditoriumId,
      startTime: new Date(dto.startTime).toISOString(),
      durationMin: Number(dto.durationMin),
      basePrice: dto.basePrice ?? null,
    };
  }

  async holdSeat(
    city: string,
    dto: HoldSeatRequest,
  ): Promise<HoldSeatResponse> {
    this.logger.debug('Entramos a hold seat - scheduling, con dto: ', dto);
    const result = await this.holdUseCase.execute({
      city,
      showId: dto.showId,
      seatId: dto.seatId,
      customerId: dto.customerId,
      saleId: dto.saleId,
      ttlSeconds: dto.ttlSeconds,
    });

    return {
      seatId: result.seatId,
      showId: dto.showId,
      customerId: dto.customerId,
      saleId: dto.saleId ?? null,
      reservedUntil: result.reservedUntil
        ? result.reservedUntil.toISOString()
        : null,
    };
  }

  async confirmSeat(
    city: string,
    dto: ConfirmSeatRequest,
  ): Promise<ConfirmSeatResponse> {
    await this.confirmUseCase.execute({
      city,
      showId: dto.showId,
      seatId: dto.seatId,
      customerId: dto.customerId,
    });
    return { success: true };
  }

  async releaseSeat(
    city: string,
    dto: ReleaseSeatRequest,
  ): Promise<ReleaseSeatResponse> {
    await this.releaseUseCase.execute({
      city,
      showId: dto.showId,
      seatId: dto.seatId,
    });
    return { success: true };
  }
}
