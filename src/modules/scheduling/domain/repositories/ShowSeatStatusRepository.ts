import { ShowSeatStatus } from '../../persistence/entity/showSeatStatus.entity';

export interface ShowSeatStatusRepository {
  findByCode(code: string, city: string): Promise<ShowSeatStatus | null>;
  findAll(city: string): Promise<ShowSeatStatus[]>;
}
