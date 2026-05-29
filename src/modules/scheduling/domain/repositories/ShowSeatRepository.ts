import { ShowSeat } from '../entities/ShowSeat';

export interface ShowSeatRepository {
  findById(id: string, city: string): Promise<ShowSeat | null>;
  findAll(city: string, showId?: string): Promise<ShowSeat[]>;
}
