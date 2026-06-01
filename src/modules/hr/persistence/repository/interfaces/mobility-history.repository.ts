import { MobilityHistory } from '../../entity/mobility-history.entity';

export interface MobilityHistoryRepository {
  save(record: MobilityHistory): Promise<MobilityHistory>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<MobilityHistory | null>;
  findAll(): Promise<MobilityHistory[]>;
  findByEmployeeId(employeeId: string): Promise<MobilityHistory[]>;
  findByTransferDateRange(from: string, to: string): Promise<MobilityHistory[]>;
  findByApprovedById(approvedById: string): Promise<MobilityHistory[]>;
}

export const MOBILITY_HISTORY_REPOSITORY_TOKEN = Symbol('MobilityHistoryRepository');

