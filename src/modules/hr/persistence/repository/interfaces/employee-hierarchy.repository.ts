import { EmployeeHierarchy } from '../../entity/employee-hierarchy.entity';

export interface EmployeeHierarchyRepository {
  save(record: EmployeeHierarchy): Promise<EmployeeHierarchy>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<EmployeeHierarchy | null>;
  findAll(): Promise<EmployeeHierarchy[]>;
  findByEmployeeId(employeeId: string): Promise<EmployeeHierarchy[]>;
  findByManagerId(managerId: string): Promise<EmployeeHierarchy[]>;
  findActiveByEmployeeId(employeeId: string): Promise<EmployeeHierarchy | null>;
}

export const EMPLOYEE_HIERARCHY_REPOSITORY_TOKEN = Symbol('EmployeeHierarchyRepository');

