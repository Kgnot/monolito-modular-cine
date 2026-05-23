import { ShowSeat } from './ShowSeat';

export class Show {
  constructor(
    public id: string,
    public movieId: string,
    public formatId: string,
    public languageId: string,
    public auditoriumId: string,
    public auditoriumName: string | null,
    public startTime: Date,
    public endTime: Date,
    public seats: ShowSeat[] = [],
  ) {}

  // domain helper: ensure times
  validateTimes() {
    if (this.startTime >= this.endTime) throw new Error('startTime must be before endTime');
  }
}
