import { SalaryHistory } from '../../entity/salary-history.entity';

export interface SalaryHistoryRepository {
  save(record: SalaryHistory): Promise<SalaryHistory>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<SalaryHistory | null>;
  findAll(): Promise<SalaryHistory[]>;
  findByEmployeeId(employeeId: string): Promise<SalaryHistory[]>;
  findCurrentByEmployeeId(employeeId: string): Promise<SalaryHistory | null>;
}

export const SALARY_HISTORY_REPOSITORY_TOKEN = Symbol('SalaryHistoryRepository');

