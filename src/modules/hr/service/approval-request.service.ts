import { Inject, Injectable } from '@nestjs/common';
import type { ApprovalRequestRepository } from '@modules/hr/persistence/repository/interfaces/approval-request.repository';
import { APPROVAL_REQUEST_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/approval-request.repository';
import { ApprovalRequest } from '@modules/hr/persistence/entity/approval-request.entity';
import { ApprovalRequestServiceDto } from '@modules/hr/service/dto/hr.service.dto';

@Injectable()
export class ApprovalRequestService {
  constructor(
    @Inject(APPROVAL_REQUEST_REPOSITORY_TOKEN)
    private readonly repository: ApprovalRequestRepository,
  ) {}

  async save(request: ApprovalRequestServiceDto): Promise<ApprovalRequestServiceDto> {
    const saved = await this.repository.save(this.toEntity(request));
    return this.toDto(saved);
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }

  async findById(id: string): Promise<ApprovalRequestServiceDto | null> {
    const result = await this.repository.findById(id);
    return result ? this.toDto(result) : null;
  }

  async findAll(): Promise<ApprovalRequestServiceDto[]> {
    const results = await this.repository.findAll();
    return results.map((item) => this.toDto(item));
  }

  async findByRequesterId(requesterId: string): Promise<ApprovalRequestServiceDto[]> {
    const results = await this.repository.findByRequesterId(requesterId);
    return results.map((item) => this.toDto(item));
  }

  async findByStatusId(statusId: number): Promise<ApprovalRequestServiceDto[]> {
    const results = await this.repository.findByStatusId(statusId);
    return results.map((item) => this.toDto(item));
  }

  async findByTypeId(typeId: number): Promise<ApprovalRequestServiceDto[]> {
    const results = await this.repository.findByTypeId(typeId);
    return results.map((item) => this.toDto(item));
  }

  async findByApprovedById(approvedById: string): Promise<ApprovalRequestServiceDto[]> {
    const results = await this.repository.findByApprovedById(approvedById);
    return results.map((item) => this.toDto(item));
  }

  private toEntity(dto: ApprovalRequestServiceDto): ApprovalRequest {
    const entity = new ApprovalRequest();
    if (dto.id !== undefined) {
      entity.id = dto.id;
    }
    entity.typeId = dto.typeId;
    entity.requesterId = dto.requesterId;
    entity.description = dto.description;
    entity.statusId = dto.statusId;
    if (dto.approvedById !== undefined) {
      entity.approvedById = dto.approvedById;
    }
    if (dto.createdAt !== undefined) {
      entity.createdAt = dto.createdAt;
    }
    if (dto.resolvedAt !== undefined) {
      entity.resolvedAt = dto.resolvedAt;
    }
    return entity;
  }

  private toDto(entity: ApprovalRequest): ApprovalRequestServiceDto {
    return {
      id: entity.id,
      typeId: entity.typeId,
      requesterId: entity.requesterId,
      description: entity.description,
      statusId: entity.statusId,
      approvedById: entity.approvedById,
      createdAt: entity.createdAt,
      resolvedAt: entity.resolvedAt,
    };
  }
}
