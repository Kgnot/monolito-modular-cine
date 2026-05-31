import { SeatTypePriceHistory } from '../../entity/seatTypePriceHistory.entity';

export const SEAT_TYPE_PRICE_HISTORY_REPOSITORY = Symbol('SEAT_TYPE_PRICE_HISTORY_REPOSITORY');

export interface SeatTypePriceHistoryRepository {
  save(seatTypePriceHistory: SeatTypePriceHistory): Promise<SeatTypePriceHistory>;
  findById(id: string): Promise<SeatTypePriceHistory | null>;
  findAll(): Promise<SeatTypePriceHistory[]>;
  findBySeatTypeId(seatTypeId: string): Promise<SeatTypePriceHistory[]>;
  findCurrentBySeatTypeId(seatTypeId: string): Promise<SeatTypePriceHistory | null>;
  delete(id: string): Promise<void>;
}
