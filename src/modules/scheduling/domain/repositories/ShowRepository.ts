import { Show } from '../entities/Show';

export interface ShowRepository {
  save(show: Show, city: string, queryRunner?: any): Promise<void>;
  findById(id: string, city: string, queryRunner?: any): Promise<Show | null>;
  findConflictingShows(auditoriumId: string, startTime: Date, durationMin: number, city: string): Promise<Show[]>;
}
