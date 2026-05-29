import { Result } from '@shared/utils/Result';
import { Show } from '@modules/scheduling/persistence/entity';


export interface ShowRepository {
  save(show: Show): Promise<Result<void>>;
  findAll(): Promise<Result<Show[]>>;
  findById(id: string): Promise<Result<Show>>;
  findConflictingShows(auditoriumId: string, startTime: Date, durationMin: number): Promise<Result<Show[]>>;
  delete(id: string): Promise<Result<void>>;
}
