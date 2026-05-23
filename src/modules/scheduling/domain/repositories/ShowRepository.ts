import { Show } from '../entities/Show';

export interface ShowRepository {
  save(show: Show, city: string): Promise<void>;
  findById(id: string, city: string): Promise<Show | null>;
  findConflictingShows(auditoriumId: string, startTime: Date, endTime: Date, city: string): Promise<Show[]>;
}
