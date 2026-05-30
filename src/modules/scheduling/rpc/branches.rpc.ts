import { Inject, Injectable } from '@nestjs/common';
import { City } from '@database/region';
import {
  BRANCHES_PORT,
  type BranchesPort,
  type SeatInfo,
} from '@modules/branches/api';

export interface SeatsRpc {
  getSeatsByIds(seatIds: string[], city: City): Promise<SeatInfo[]>;
}

export const SEATS_RPC_TOKEN = Symbol('SeatsRpc');

@Injectable()
export class SeatsRpcImpl implements SeatsRpc {
  constructor(
    @Inject(BRANCHES_PORT)
    private readonly branchesPort: BranchesPort,
  ) {}

  async getSeatsByIds(seatIds: string[], city: City): Promise<SeatInfo[]> {
    if (!seatIds.length) return [];
    return this.branchesPort.getSeatsByIds(seatIds, city);
  }
}