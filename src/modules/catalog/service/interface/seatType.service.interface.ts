import { CreateSeatTypeDto, SeatTypeResponseDto } from '../../api/dto';

export const SEAT_TYPE_SERVICE = Symbol('SEAT_TYPE_SERVICE');

export interface SeatTypeService {
  create(dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto>;
  findAll(): Promise<SeatTypeResponseDto[]>;
  findById(id: string): Promise<SeatTypeResponseDto>;
  update(id: string, dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto>;
  delete(id: string): Promise<void>;
}
