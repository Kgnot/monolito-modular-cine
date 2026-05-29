import { Inject, Injectable } from '@nestjs/common';
import type { SalaryHistoryRepository } from '@modules/hr/persistence/repository/interfaces/salary-history.repository';
import { SALARY_HISTORY_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/salary-history.repository';
import { SalaryHistory } from '@modules/hr/persistence/entity/salary-history.entity';
import { SalaryHistoryServiceDto } from '@modules/hr/service/dto/hr.service.dto';

@Injectable()
export class SalaryHistoryService {
  constructor(
    @Inject(SALARY_HISTORY_REPOSITORY_TOKEN)
    private readonly repository: SalaryHistoryRepository,
  ) {}

  async save(record: SalaryHistoryServiceDto): Promise<SalaryHistoryServiceDto> {
    const saved = await this.repository.save(this.toEntity(record));
    return this.toDto(saved);
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }

  async findById(id: string): Promise<SalaryHistoryServiceDto | null> {
    const result = await this.repository.findById(id);
    return result ? this.toDto(result) : null;
  }

  async findAll(): Promise<SalaryHistoryServiceDto[]> {
    const results = await this.repository.findAll();
    return results.map((item) => this.toDto(item));
  }

  async findByEmployeeId(employeeId: string): Promise<SalaryHistoryServiceDto[]> {
    const results = await this.repository.findByEmployeeId(employeeId);
    return results.map((item) => this.toDto(item));
  }

  async findCurrentByEmployeeId(employeeId: string): Promise<SalaryHistoryServiceDto | null> {
    const result = await this.repository.findCurrentByEmployeeId(employeeId);
    return result ? this.toDto(result) : null;
  }

  private toEntity(dto: SalaryHistoryServiceDto): SalaryHistory {
    const entity = new SalaryHistory();
    if (dto.id !== undefined) {
      entity.id = dto.id;
    }
    entity.employeeId = dto.employeeId;
    entity.salary = dto.salary;
    entity.startDate = dto.startDate;
    if (dto.endDate !== undefined) {
      entity.endDate = dto.endDate;
    }
    if (dto.reason !== undefined) {
      entity.reason = dto.reason;
    }
    return entity;
  }

  private toDto(entity: SalaryHistory): SalaryHistoryServiceDto {
    return {
      id: entity.id,
      employeeId: entity.employeeId,
      salary: entity.salary,
      startDate: entity.startDate,
      endDate: entity.endDate,
      reason: entity.reason,
    };
  }
}
