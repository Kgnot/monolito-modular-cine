import { ShowSeatStatus } from '@modules/scheduling/persistence/entity';
import { Result } from '@shared/utils/Result';

export interface ShowSeatStatusRepository {
  findById(id: number): Promise<Result<ShowSeatStatus>>;
  findByCode(code: string): Promise<Result<ShowSeatStatus>>;
  findAll(): Promise<Result<ShowSeatStatus[]>>;
  save(status: ShowSeatStatus): Promise<Result<ShowSeatStatus>>;
  deleteById(id: number): Promise<Result<void>>;
}
