import { Show } from '../entities/Show';

export interface ShowRepository {
  save(show: Show, city: string, queryRunner?: any): Promise<void>;
  findAll(city: string, queryRunner?: any): Promise<Show[]>;
  findById(id: string, city: string, queryRunner?: any): Promise<Show | null>;
  findConflictingShows(auditoriumId: string, startTime: Date, durationMin: number, city: string): Promise<Show[]>;
  delete(id: string, city: string, queryRunner?: any): Promise<void>;
}
