import { SeatType } from '../../entity/seatType.entity';

export const SEAT_TYPE_REPOSITORY = Symbol('SEAT_TYPE_REPOSITORY');

export interface SeatTypeRepository {
  save(seatType: SeatType): Promise<SeatType>;
  findById(id: string): Promise<SeatType | null>;
  findByName(name: string): Promise<SeatType | null>;
  findAll(): Promise<SeatType[]>;
  delete(id: string): Promise<void>;
}
