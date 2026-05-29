import { Inject, Injectable } from '@nestjs/common';
import type { EmployeeHierarchyRepository } from '@modules/hr/persistence/repository/interfaces/employee-hierarchy.repository';
import { EMPLOYEE_HIERARCHY_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/employee-hierarchy.repository';
import { EmployeeHierarchy } from '@modules/hr/persistence/entity/employee-hierarchy.entity';
import { EmployeeHierarchyServiceDto } from '@modules/hr/service/dto/hr.service.dto';

@Injectable()
export class EmployeeHierarchyService {
  constructor(
    @Inject(EMPLOYEE_HIERARCHY_REPOSITORY_TOKEN)
    private readonly repository: EmployeeHierarchyRepository,
  ) {}

  async save(record: EmployeeHierarchyServiceDto): Promise<EmployeeHierarchyServiceDto> {
    const saved = await this.repository.save(this.toEntity(record));
    return this.toDto(saved);
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }

  async findById(id: string): Promise<EmployeeHierarchyServiceDto | null> {
    const result = await this.repository.findById(id);
    return result ? this.toDto(result) : null;
  }

  async findAll(): Promise<EmployeeHierarchyServiceDto[]> {
    const results = await this.repository.findAll();
    return results.map((item) => this.toDto(item));
  }

  async findByEmployeeId(employeeId: string): Promise<EmployeeHierarchyServiceDto[]> {
    const results = await this.repository.findByEmployeeId(employeeId);
    return results.map((item) => this.toDto(item));
  }

  async findByManagerId(managerId: string): Promise<EmployeeHierarchyServiceDto[]> {
    const results = await this.repository.findByManagerId(managerId);
    return results.map((item) => this.toDto(item));
  }

  async findActiveByEmployeeId(employeeId: string): Promise<EmployeeHierarchyServiceDto | null> {
    const result = await this.repository.findActiveByEmployeeId(employeeId);
    return result ? this.toDto(result) : null;
  }

  private toEntity(dto: EmployeeHierarchyServiceDto): EmployeeHierarchy {
    const entity = new EmployeeHierarchy();
    if (dto.id !== undefined) {
      entity.id = dto.id;
    }
    entity.employeeId = dto.employeeId;
    entity.managerId = dto.managerId;
    entity.startDate = dto.startDate;
    if (dto.endDate !== undefined) {
      entity.endDate = dto.endDate;
    }
    return entity;
  }

  private toDto(entity: EmployeeHierarchy): EmployeeHierarchyServiceDto {
    return {
      id: entity.id,
      employeeId: entity.employeeId,
      managerId: entity.managerId,
      startDate: entity.startDate,
      endDate: entity.endDate,
    };
  }
}
