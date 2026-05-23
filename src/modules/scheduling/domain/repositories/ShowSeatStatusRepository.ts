import { ShowSeatStatus } from '../../persistence/entity/showSeatStatus.entity';

export interface ShowSeatStatusRepository {
  findById(id: string, city: string): Promise<ShowSeatStatus | null>;
  findByCode(code: string, city: string): Promise<ShowSeatStatus | null>;
  findAll(city: string): Promise<ShowSeatStatus[]>;
  save(status: ShowSeatStatus, city: string): Promise<ShowSeatStatus>;
  deleteById(id: string, city: string): Promise<void>;
}
