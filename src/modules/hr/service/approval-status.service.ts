import { Inject, Injectable } from '@nestjs/common';
import type { ApprovalStatusRepository } from '@modules/hr/persistence/repository/interfaces/approval-status.repository';
import { APPROVAL_STATUS_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/approval-status.repository';
import { ApprovalStatus } from '@modules/hr/persistence/entity/approval-status.entity';
import { ApprovalStatusServiceDto } from '@modules/hr/service/dto/hr.service.dto';

@Injectable()
export class ApprovalStatusService {
  constructor(
    @Inject(APPROVAL_STATUS_REPOSITORY_TOKEN)
    private readonly repository: ApprovalStatusRepository,
  ) {}

  async save(status: ApprovalStatusServiceDto): Promise<ApprovalStatusServiceDto> {
    const saved = await this.repository.save(this.toEntity(status));
    return this.toDto(saved);
  }

  delete(id: number): Promise<void> {
    return this.repository.delete(id);
  }

  async findById(id: number): Promise<ApprovalStatusServiceDto | null> {
    const result = await this.repository.findById(id);
    return result ? this.toDto(result) : null;
  }

  async findAll(): Promise<ApprovalStatusServiceDto[]> {
    const results = await this.repository.findAll();
    return results.map((item) => this.toDto(item));
  }

  async findByCode(code: string): Promise<ApprovalStatusServiceDto | null> {
    const result = await this.repository.findByCode(code);
    return result ? this.toDto(result) : null;
  }

  async findByName(name: string): Promise<ApprovalStatusServiceDto | null> {
    const result = await this.repository.findByName(name);
    return result ? this.toDto(result) : null;
  }

  private toEntity(dto: ApprovalStatusServiceDto): ApprovalStatus {
    const entity = new ApprovalStatus();
    if (dto.id !== undefined) {
      entity.id = dto.id;
    }
    entity.code = dto.code;
    entity.name = dto.name;
    return entity;
  }

  private toDto(entity: ApprovalStatus): ApprovalStatusServiceDto {
    return {
      id: entity.id,
      code: entity.code,
      name: entity.name,
    };
  }
}
