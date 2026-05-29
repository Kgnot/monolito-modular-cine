import { Employee } from '../../entity/employee.entity';

export interface EmployeeRepository {
  save(employee: Employee): Promise<Employee>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<Employee | null>;
  findAll(): Promise<Employee[]>;
  findByUserId(userId: string): Promise<Employee | null>;
  findByEmployeeCode(employeeCode: string): Promise<Employee | null>;
  findByCityId(cityId: number): Promise<Employee[]>;
  findActive(): Promise<Employee[]>;
}

export const EMPLOYEE_REPOSITORY_TOKEN = Symbol('EmployeeRepository');

