import { City } from '@database/region';

export interface SeatInfo {
  seatId: string;
  row: string;
  number: number;
  seatType: {
    id:number,
    name:string,
    price: string
  }
}


export interface AuditoriumResult {
  auditoriumId: string;
  multiplex: string;
  name: string;
}

export interface SeatTypeResult {
  id: number;
  name: string;
  price: string;
}

export interface BranchesPort {
  getAuditoriumById(id: string, city: City): Promise<AuditoriumResult>;
  getSeatsByIds(seatIds: string[], city: City): Promise<SeatInfo[]>; // ← nuevo
  createSeatType(seatType: SeatTypeResult, city: City): Promise<SeatTypeResult>;
  updateSeatType(id: number, seatType: SeatTypeResult, city: City): Promise<SeatTypeResult>;
  deleteSeatType(id: number, city: City): Promise<void>;
}
