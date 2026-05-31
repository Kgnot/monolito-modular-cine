import { Inject, Injectable } from '@nestjs/common';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../../persistence/repository/tokens';
import type { GeoRepositoryFactory } from '../../persistence/factory/geo-city-repository.factory';
import { TypeOrmUnitOfWork } from '../../utils/unit-of-work';
import { City } from '@database/region';
import { Show } from '../../persistence/entity/show.entity';
import { ShowSeat } from '@modules/scheduling/persistence/entity';
import { v4 as uuidv4 } from 'uuid';

export interface ScheduleShowCommand {
  city: string;
  movieId: string;
  formatId: number;
  languageId: number;
  auditoriumId: string;
  startTime: Date;
  durationMin: number;
  basePrice?: string | null;
  seats: { id?: string; seatId: string }[];
}

@Injectable()
export class ScheduleShowUseCase {
  constructor(private readonly work: TypeOrmUnitOfWork) {}

  async execute(cmd: ScheduleShowCommand): Promise<{ id: string }> {
    if (!cmd.startTime) throw new Error('Show must have a start time');
    if (!cmd.durationMin) throw new Error('Show must have a duration');
    if (!cmd.auditoriumId) throw new Error('Show must have an auditorium');
    if (!cmd.movieId) throw new Error('Show must have a movie');
    if (!cmd.seats?.length) throw new Error('Show must have at least one seat');

    const show = this.buildShow(cmd);

    await this.work.execute(cmd.city as City, async (factory) => {
      const conflictsResult = await factory
        .showRepository()
        .findConflictingShows(
          show.auditoriumId,
          show.startTime,
          show.durationMin as number,
        );
      if (conflictsResult.isError()) throw conflictsResult.getError();
      if (conflictsResult.getValue()?.length)
        throw new Error('Conflicting shows in auditorium');

      const availableResult = await factory
        .showSeatStatusRepository()
        .findByCode('AVAILABLE');
      if (availableResult.isError()) throw availableResult.getError();
      const available = availableResult.getValue();
      if (!available) throw new Error('AVAILABLE seat status not found');

      show.seats.forEach((seat) => {
        seat.statusId = available.id;
        seat.showId = show.id;
      });

      const saveResult = await factory.showRepository().save(show);
      if (saveResult.isError()) throw saveResult.getError();
    });

    return { id: show.id };
  }

  private buildShow(cmd: ScheduleShowCommand): Show {
    const show = new Show();
    show.id = uuidv4();
    show.movieId = cmd.movieId;
    show.formatId = cmd.formatId;
    show.languageId = cmd.languageId;
    show.auditoriumId = cmd.auditoriumId;
    show.startTime = cmd.startTime;
    show.durationMin = cmd.durationMin;
    show.basePrice = cmd.basePrice ?? null;
    show.seats = cmd.seats.map((s) => {
      const seat = new ShowSeat();
      seat.id = s.id ?? uuidv4();
      seat.seatId = s.seatId;
      return seat;
    });
    return show;
  }
}
