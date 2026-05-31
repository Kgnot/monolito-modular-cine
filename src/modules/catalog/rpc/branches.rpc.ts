import { SeatTypeDtoRpc } from '@modules/catalog/rpc/dto/branches.dto';
import { City } from '@database/region';

export interface BranchesRpc {
  createSeatType(seatType: SeatTypeDtoRpc, city: City): Promise<void>;
  deleteSeatType(seatTypeId: string): Promise<void>;
}
