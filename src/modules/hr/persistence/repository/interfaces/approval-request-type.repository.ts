import { ApprovalRequestType } from '../../entity/approval-request-type.entity';

export interface ApprovalRequestTypeRepository {
  save(type: ApprovalRequestType): Promise<ApprovalRequestType>;
  delete(id: number): Promise<void>;
  findById(id: number): Promise<ApprovalRequestType | null>;
  findAll(): Promise<ApprovalRequestType[]>;
  findByCode(code: string): Promise<ApprovalRequestType | null>;
  findByName(name: string): Promise<ApprovalRequestType | null>;
}

export const APPROVAL_REQUEST_TYPE_REPOSITORY_TOKEN = Symbol('ApprovalRequestTypeRepository');

