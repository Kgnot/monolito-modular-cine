import { SeatReservation } from '@modules/scheduling/persistence/entity';
import { Result } from '@shared/utils/Result';

export interface SeatReservationRepository {
  create(params: {
    showSeatId: string;
    customerId: string;
    saleId?: string | null;
    reservedUntil: Date;
  }): Promise<Result<SeatReservation>>;

  findById(id: string): Promise<Result<SeatReservation | null>>;
  findByShowSeatId(showSeatId: string): Promise<Result<SeatReservation | null>>;
  findBySaleId(saleId: string): Promise<Result<SeatReservation[]>>;
  findActiveBySaleId(saleId: string): Promise<Result<SeatReservation[]>>;
  findByCustomerId(customerId: string): Promise<Result<SeatReservation[]>>;
  findActiveByCustomerId(customerId: string): Promise<Result<SeatReservation[]>>;
  deleteByShowSeatId(showSeatId: string): Promise<Result<void>>;
  deleteById(id: string): Promise<Result<void>>;
}