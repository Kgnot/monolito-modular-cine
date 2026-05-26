import { ShowSeat } from './ShowSeat';

export class Show {
  constructor(
    public id: string,
    public movieId: string,
    public formatId: number,
    public languageId: number,
    public auditoriumId: string,
    public startTime: Date | null,
    public durationMin: number | null,
    public basePrice: string | null,
    public seats: ShowSeat[] = [],
  ) {}

  validateSchedule() {
    if (this.durationMin === null || !Number.isInteger(this.durationMin) || this.durationMin <= 0) {
      throw new Error('durationMin must be a positive integer');
    }

    if (!this.startTime || Number.isNaN(this.startTime.getTime())) {
      throw new Error('startTime must be a valid date');
    }
  }

  getEndTime(): Date {
    this.validateSchedule();
    return new Date((this.startTime as Date).getTime() + (this.durationMin as number) * 60000);
  }
}
