import { Inject, Injectable } from '@nestjs/common';
import { City } from '@database/region';
import {
  AuditoriumResult,
  BRANCHES_PORT,
  type BranchesPort,
} from '@modules/branches/api';

export interface AuditoriumRpc {
  getAuditoriumById(id: string, city: City): Promise<AuditoriumResult>;
}

export const AUDITORIUM_RPC_TOKEN = Symbol('AuditoriumRpc');

@Injectable()
export class AuditoriumRpcImpl implements AuditoriumRpc {
  constructor(
    @Inject(BRANCHES_PORT)
    private readonly branchesPort: BranchesPort) {}

  async getAuditoriumById(id: string, city: City): Promise<AuditoriumResult> {
    return this.branchesPort.getAuditoriumById(id, city);
  }
}