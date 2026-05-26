import { Inject, Injectable } from '@nestjs/common';
import type { EmployeeRepository } from '@modules/hr/persistence/repository/interfaces/employee.repository';
import { EMPLOYEE_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/employee.repository';
import { Employee } from '@modules/hr/persistence/entity/employee.entity';
import { EmployeeServiceDto } from '@modules/hr/service/dto/hr.service.dto';

@Injectable()
export class EmployeeService {
  constructor(
    @Inject(EMPLOYEE_REPOSITORY_TOKEN)
    private readonly repository: EmployeeRepository,
  ) {}

  async save(employee: EmployeeServiceDto): Promise<EmployeeServiceDto> {
    const saved = await this.repository.save(this.toEntity(employee));
    return this.toDto(saved);
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }

  async findById(id: string): Promise<EmployeeServiceDto | null> {
    const result = await this.repository.findById(id);
    return result ? this.toDto(result) : null;
  }

  async findAll(): Promise<EmployeeServiceDto[]> {
    const results = await this.repository.findAll();
    return results.map((item) => this.toDto(item));
  }

  async findByUserId(userId: string): Promise<EmployeeServiceDto | null> {
    const result = await this.repository.findByUserId(userId);
    return result ? this.toDto(result) : null;
  }

  async findByEmployeeCode(employeeCode: string): Promise<EmployeeServiceDto | null> {
    const result = await this.repository.findByEmployeeCode(employeeCode);
    return result ? this.toDto(result) : null;
  }

  async findByCityId(cityId: number): Promise<EmployeeServiceDto[]> {
    const results = await this.repository.findByCityId(cityId);
    return results.map((item) => this.toDto(item));
  }

  async findActive(): Promise<EmployeeServiceDto[]> {
    const results = await this.repository.findActive();
    return results.map((item) => this.toDto(item));
  }

  private toEntity(dto: EmployeeServiceDto): Employee {
    const entity = new Employee();
    if (dto.id !== undefined) {
      entity.id = dto.id;
    }
    entity.userId = dto.userId;
    entity.employeeCode = dto.employeeCode;
    entity.contractStartDate = dto.contractStartDate;
    entity.currentSalary = dto.currentSalary;
    entity.cityId = dto.cityId;
    if (dto.externalMultiplexId !== undefined) {
      entity.externalMultiplexId = dto.externalMultiplexId;
    }
    if (dto.isActive !== undefined) {
      entity.isActive = dto.isActive;
    }
    return entity;
  }

  private toDto(entity: Employee): EmployeeServiceDto {
    return {
      id: entity.id,
      userId: entity.userId,
      employeeCode: entity.employeeCode,
      contractStartDate: entity.contractStartDate,
      currentSalary: entity.currentSalary,
      cityId: entity.cityId,
      externalMultiplexId: entity.externalMultiplexId,
      isActive: entity.isActive,
    };
  }
}
