import { ApprovalRequest } from '../../entity/approval-request.entity';

export interface ApprovalRequestRepository {
  save(request: ApprovalRequest): Promise<ApprovalRequest>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<ApprovalRequest | null>;
  findAll(): Promise<ApprovalRequest[]>;
  findByRequesterId(requesterId: string): Promise<ApprovalRequest[]>;
  findByStatusId(statusId: number): Promise<ApprovalRequest[]>;
  findByTypeId(typeId: number): Promise<ApprovalRequest[]>;
  findByApprovedById(approvedById: string): Promise<ApprovalRequest[]>;
}

export const APPROVAL_REQUEST_REPOSITORY_TOKEN = Symbol('ApprovalRequestRepository');

