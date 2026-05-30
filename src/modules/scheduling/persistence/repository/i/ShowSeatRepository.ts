import { ShowSeat } from '@modules/scheduling/persistence/entity';
import { Result } from '@shared/utils/Result';


export interface ShowSeatRepository {
  findById(id: string): Promise<Result<ShowSeat>>;
  findBySeatId(seatId: string): Promise<Result<ShowSeat>>;
  findAll(showId?: string): Promise<Result<ShowSeat[]>>;
  findByCustomerId(customerId: string): Promise<Result<ShowSeat[]>>;
  findActiveByCustomerId(customerId: string): Promise<Result<ShowSeat[]>>;
  save(seat: ShowSeat): Promise<Result<void>>;
  delete(id: string): Promise<Result<void>>;
  // hold seat:
  holdSeat(params: {
    showId: string;
    seatId: string;
    customerId: string;
    heldStatusId: number;
    reservedUntil: Date;
  }): Promise<Result<{ affected: number }>>;
}
