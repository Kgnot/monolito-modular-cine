import { Inject, Injectable } from '@nestjs/common';
import type { ApprovalRequestTypeRepository } from '@modules/hr/persistence/repository/interfaces/approval-request-type.repository';
import { APPROVAL_REQUEST_TYPE_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/approval-request-type.repository';
import { ApprovalRequestType } from '@modules/hr/persistence/entity/approval-request-type.entity';
import { ApprovalRequestTypeServiceDto } from '@modules/hr/service/dto/hr.service.dto';

@Injectable()
export class ApprovalRequestTypeService {
  constructor(
    @Inject(APPROVAL_REQUEST_TYPE_REPOSITORY_TOKEN)
    private readonly repository: ApprovalRequestTypeRepository,
  ) {}

  async save(type: ApprovalRequestTypeServiceDto): Promise<ApprovalRequestTypeServiceDto> {
    const saved = await this.repository.save(this.toEntity(type));
    return this.toDto(saved);
  }

  delete(id: number): Promise<void> {
    return this.repository.delete(id);
  }

  async findById(id: number): Promise<ApprovalRequestTypeServiceDto | null> {
    const result = await this.repository.findById(id);
    return result ? this.toDto(result) : null;
  }

  async findAll(): Promise<ApprovalRequestTypeServiceDto[]> {
    const results = await this.repository.findAll();
    return results.map((item) => this.toDto(item));
  }

  async findByCode(code: string): Promise<ApprovalRequestTypeServiceDto | null> {
    const result = await this.repository.findByCode(code);
    return result ? this.toDto(result) : null;
  }

  async findByName(name: string): Promise<ApprovalRequestTypeServiceDto | null> {
    const result = await this.repository.findByName(name);
    return result ? this.toDto(result) : null;
  }

  private toEntity(dto: ApprovalRequestTypeServiceDto): ApprovalRequestType {
    const entity = new ApprovalRequestType();
    if (dto.id !== undefined) {
      entity.id = dto.id;
    }
    entity.code = dto.code;
    entity.name = dto.name;
    return entity;
  }

  private toDto(entity: ApprovalRequestType): ApprovalRequestTypeServiceDto {
    return {
      id: entity.id,
      code: entity.code,
      name: entity.name,
    };
  }
}
