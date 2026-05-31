import { ShowSeat } from '@modules/scheduling/persistence/entity';
import { Result } from '@shared/utils/Result';


export interface ShowSeatRepository {
  findById(id: string): Promise<Result<ShowSeat>>;
  findBySeatId(seatId: string): Promise<Result<ShowSeat>>;
  findAll(showId?: string): Promise<Result<ShowSeat[]>>;
  save(seat: ShowSeat): Promise<Result<void>>;
  delete(id: string): Promise<Result<void>>;
  // hold seat:
  holdSeat(params: {
    showId: string;
    seatId: string;
    heldStatusId: number;
  }): Promise<Result<{ affected: number }>>;
  releaseSeat(params: {
    showId: string;
    seatId: string;
    availableStatusId: number;
  }): Promise<Result<{ affected: number }>>
  confirmSeat(params: {
    showId: string;
    seatId: string;
    soldStatusId: number;
  }): Promise<Result<{ affected: number }>>;
}
