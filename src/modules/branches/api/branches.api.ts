import { City } from '@database/region';

export interface AuditoriumResult {
  auditoriumId: string;
  multiplex: string;
  name: string;
}

export interface BranchesPort {
  getAuditoriumById(id: string, city: City): Promise<AuditoriumResult>;
}
