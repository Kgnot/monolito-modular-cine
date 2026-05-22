import { ApprovalStatus } from '../../entity/approval-status.entity';

export interface ApprovalStatusRepository {
  save(status: ApprovalStatus): Promise<ApprovalStatus>;
  delete(id: number): Promise<void>;
  findById(id: number): Promise<ApprovalStatus | null>;
  findAll(): Promise<ApprovalStatus[]>;
  findByCode(code: string): Promise<ApprovalStatus | null>;
  findByName(name: string): Promise<ApprovalStatus | null>;
}

export const APPROVAL_STATUS_REPOSITORY_TOKEN = Symbol('ApprovalStatusRepository');

