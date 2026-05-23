import { Injectable, Inject } from '@nestjs/common';
import { SeatAllocationService } from '../../domain/services/SeatAllocationService';
import { requestToDomain } from '../mappers/show.app.mapper';
import { ScheduleShowRequestDto } from '../dto/scheduleShow.request';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ScheduleShowUseCase {
  constructor(private readonly seatService: SeatAllocationService) {}

  async execute(city: string, dto: ScheduleShowRequestDto) {
    const domain = requestToDomain(dto);
    domain.id = uuidv4();
    // assign seat showId and ids if missing
    domain.seats.forEach(s => {
      if (!s.id) s.id = uuidv4();
      s.showId = domain.id;
    });
    await this.seatService.scheduleShow(city, domain);
    return { id: domain.id, movieId: domain.movieId, auditoriumId: domain.auditoriumId, startTime: domain.startTime.toISOString(), endTime: domain.endTime.toISOString() };
  }
}
