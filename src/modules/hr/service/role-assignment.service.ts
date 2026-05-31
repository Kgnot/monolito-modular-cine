import { Inject, Injectable } from '@nestjs/common';
import type { RoleAssignmentRepository } from '@modules/hr/persistence/repository/interfaces/role-assignment.repository';
import { ROLE_ASSIGNMENT_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/role-assignment.repository';
import { RoleAssignment } from '@modules/hr/persistence/entity/role-assignment.entity';
import { RoleAssignmentServiceDto } from '@modules/hr/service/dto/hr.service.dto';

@Injectable()
export class RoleAssignmentService {
  constructor(
    @Inject(ROLE_ASSIGNMENT_REPOSITORY_TOKEN)
    private readonly repository: RoleAssignmentRepository,
  ) {}

  async save(assignment: RoleAssignmentServiceDto): Promise<RoleAssignmentServiceDto> {
    const saved = await this.repository.save(this.toEntity(assignment));
    return this.toDto(saved);
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }

  async findById(id: string): Promise<RoleAssignmentServiceDto | null> {
    const result = await this.repository.findById(id);
    return result ? this.toDto(result) : null;
  }

  async findAll(): Promise<RoleAssignmentServiceDto[]> {
    const results = await this.repository.findAll();
    return results.map((item) => this.toDto(item));
  }

  async findByEmployeeId(employeeId: string): Promise<RoleAssignmentServiceDto[]> {
    const results = await this.repository.findByEmployeeId(employeeId);
    return results.map((item) => this.toDto(item));
  }

  async findByRoleId(roleId: number): Promise<RoleAssignmentServiceDto[]> {
    const results = await this.repository.findByRoleId(roleId);
    return results.map((item) => this.toDto(item));
  }

  async findByCityId(cityId: number): Promise<RoleAssignmentServiceDto[]> {
    const results = await this.repository.findByCityId(cityId);
    return results.map((item) => this.toDto(item));
  }

  async findActiveByEmployeeId(employeeId: string): Promise<RoleAssignmentServiceDto[]> {
    const results = await this.repository.findActiveByEmployeeId(employeeId);
    return results.map((item) => this.toDto(item));
  }

  private toEntity(dto: RoleAssignmentServiceDto): RoleAssignment {
    const entity = new RoleAssignment();
    if (dto.id !== undefined) {
      entity.id = dto.id;
    }
    entity.employeeId = dto.employeeId;
    entity.roleId = dto.roleId;
    entity.cityId = dto.cityId;
    if (dto.externalMultiplexId !== undefined) {
      entity.externalMultiplexId = dto.externalMultiplexId;
    }
    entity.startDate = dto.startDate;
    if (dto.endDate !== undefined) {
      entity.endDate = dto.endDate;
    }
    if (dto.changeReason !== undefined) {
      entity.changeReason = dto.changeReason;
    }
    if (dto.approvedById !== undefined) {
      entity.approvedById = dto.approvedById;
    }
    return entity;
  }

  private toDto(entity: RoleAssignment): RoleAssignmentServiceDto {
    return {
      id: entity.id,
      employeeId: entity.employeeId,
      roleId: entity.roleId,
      cityId: entity.cityId,
      externalMultiplexId: entity.externalMultiplexId,
      startDate: entity.startDate,
      endDate: entity.endDate ||  undefined,
      changeReason: entity.changeReason,
      approvedById: entity.approvedById,
    };
  }
}
